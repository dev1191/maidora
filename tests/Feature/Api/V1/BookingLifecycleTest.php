<?php

use App\Domain\Booking\Actions\TransitionBookingStatusAction;
use App\Domain\Booking\Events\BookingCancelled;
use App\Domain\Booking\Events\BookingCreated;
use App\Domain\Booking\Models\Booking;
use App\Domain\Booking\Models\BookingQuote;
use App\Domain\Catalog\Models\Addon;
use App\Domain\Catalog\Models\Service;
use App\Domain\Catalog\Models\ServiceCategory;
use App\Domain\Catalog\Models\ServicePackage;
use App\Domain\Catalog\Models\ZoneServiceRule;
use App\Domain\Customer\Models\UserAddress;
use App\Domain\Zone\Models\ServiceZone;
use App\Domain\Zone\Models\ZoneOperatingHour;
use App\Enums\BookingQuoteStatus;
use App\Enums\BookingStatus;
use App\Models\User;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Event;
use Illuminate\Validation\ValidationException;
use Laravel\Sanctum\Sanctum;

function seedBookingCatalogFixture(int $capacityLimit = 5): array
{
    $zone = ServiceZone::factory()->create([
        'center_latitude' => 27.7172000,
        'center_longitude' => 85.3240000,
        'dispatch_radius_km' => 6.00,
        'timezone' => 'Asia/Kathmandu',
        'active' => true,
    ]);

    foreach (range(1, 7) as $weekday) {
        ZoneOperatingHour::query()->create([
            'zone_id' => $zone->id,
            'weekday' => $weekday,
            'opens_at' => '07:00:00',
            'closes_at' => '20:00:00',
            'is_closed' => false,
        ]);
    }

    $category = ServiceCategory::factory()->create(['active' => true]);
    $service = Service::factory()->create(['category_id' => $category->id, 'active' => true]);
    $package = ServicePackage::factory()->create([
        'service_id' => $service->id,
        'duration_minutes' => 60,
        'base_price' => '500.00',
        'currency' => 'NPR',
        'active' => true,
    ]);
    $addon = Addon::factory()->create([
        'price' => '100.00',
        'duration_delta_minutes' => 30,
        'active' => true,
    ]);
    $package->addons()->attach($addon->id);

    ZoneServiceRule::query()->create([
        'zone_id' => $zone->id,
        'service_id' => $service->id,
        'active' => true,
        'min_notice_minutes' => 60,
        'instant_enabled' => true,
        'scheduled_enabled' => true,
        'capacity_limit' => $capacityLimit,
    ]);

    return [$zone, $service, $package, $addon];
}

test('customer can create instant booking from quote idempotently with immutable snapshot', function () {
    Event::fake([BookingCreated::class]);

    [$zone, $service, $package, $addon] = seedBookingCatalogFixture();
    $customer = User::factory()->phoneOnly()->create();
    $address = UserAddress::factory()->create([
        'user_id' => $customer->id,
        'zone_id' => $zone->id,
        'latitude' => 27.7180,
        'longitude' => 85.3250,
    ]);

    Sanctum::actingAs($customer);

    $quote = $this->postJson('/api/v1/bookings/quote', [
        'address_id' => $address->id,
        'booking_type' => 'instant',
        'service_package_id' => $package->id,
        'addon_ids' => [$addon->id],
    ])->assertCreated();

    $quoteId = (string) $quote->json('data.quote_id');

    $bookingResponse = $this->postJson('/api/v1/bookings', [
        'quote_id' => $quoteId,
        'idempotency_key' => 'booking-idem-1',
    ])->assertCreated()
        ->assertJsonPath('data.status', BookingStatus::Pending->value)
        ->assertJsonPath('data.duration_minutes', 90)
        ->assertJsonPath('data.total_amount', 600);

    Event::assertDispatched(BookingCreated::class);

    // Replay with same idempotency_key returns existing booking.
    $replay = $this->postJson('/api/v1/bookings', [
        'quote_id' => $quoteId,
        'idempotency_key' => 'booking-idem-1',
    ])->assertCreated();

    expect($replay->json('data.id'))->toBe($bookingResponse->json('data.id'));
    expect(Booking::query()->count())->toBe(1);

    // Consumed quote cannot be reused with a different idempotency_key.
    $this->postJson('/api/v1/bookings', [
        'quote_id' => $quoteId,
        'idempotency_key' => 'booking-idem-2',
    ])->assertUnprocessable()->assertJsonValidationErrors(['quote_id']);

    // Mutating catalog price does not affect confirmed booking.
    $package->update(['base_price' => '999.00']);
    $booking = Booking::query()->firstOrFail();
    expect((float) $booking->total_amount)->toBe(600.0);
    expect($booking->items()->count())->toBe(2);
    expect($booking->statusHistory()->count())->toBe(1);
});

test('customer booking list supports status date and pagination filters', function () {
    $customer = User::factory()->phoneOnly()->create();
    $active = Booking::factory()->create([
        'customer_id' => $customer->id,
        'status' => BookingStatus::InProgress,
        'scheduled_start_at' => now()->startOfDay()->addHours(10),
    ]);
    Booking::factory()->create([
        'customer_id' => $customer->id,
        'status' => BookingStatus::Completed,
        'scheduled_start_at' => now()->subDays(10),
    ]);

    Sanctum::actingAs($customer);

    $this->getJson('/api/v1/bookings?status=active&per_page=1')
        ->assertOk()
        ->assertJsonCount(1, 'data')
        ->assertJsonPath('data.0.id', $active->id)
        ->assertJsonPath('meta.per_page', 1);

    $this->getJson('/api/v1/bookings?status=past')
        ->assertOk()
        ->assertJsonCount(1, 'data')
        ->assertJsonPath('data.0.status', BookingStatus::Completed->value);
});

test('expired quote is rejected on booking creation', function () {
    [$zone, $service, $package] = seedBookingCatalogFixture();
    $customer = User::factory()->phoneOnly()->create();
    $address = UserAddress::factory()->create([
        'user_id' => $customer->id,
        'zone_id' => $zone->id,
        'latitude' => 27.7180,
        'longitude' => 85.3250,
    ]);

    Sanctum::actingAs($customer);

    $quoteRes = $this->postJson('/api/v1/bookings/quote', [
        'address_id' => $address->id,
        'booking_type' => 'instant',
        'service_package_id' => $package->id,
    ])->assertCreated();

    $quote = BookingQuote::query()->findOrFail($quoteRes->json('data.quote_id'));
    $quote->update(['expires_at' => now()->subMinute()]);

    $this->postJson('/api/v1/bookings', [
        'quote_id' => $quote->id,
    ])->assertUnprocessable()->assertJsonValidationErrors(['quote_id']);

    expect($quote->fresh()->status)->toBe(BookingQuoteStatus::Expired);
});

test('scheduled slots and booking creation enforce zone capacity', function () {
    Carbon::setTestNow(Carbon::parse('2026-11-30 08:00:00', 'Asia/Kathmandu'));

    [$zone, $service, $package] = seedBookingCatalogFixture(capacityLimit: 1);
    $customer1 = User::factory()->phoneOnly()->create();
    $address1 = UserAddress::factory()->create([
        'user_id' => $customer1->id,
        'zone_id' => $zone->id,
        'latitude' => 27.7180,
        'longitude' => 85.3250,
    ]);

    $customer2 = User::factory()->phoneOnly()->create();
    $address2 = UserAddress::factory()->create([
        'user_id' => $customer2->id,
        'zone_id' => $zone->id,
        'latitude' => 27.7180,
        'longitude' => 85.3250,
    ]);

    Sanctum::actingAs($customer1);

    $slots = $this->getJson('/api/v1/bookings/slots?zone_id='.$zone->id.'&service_package_id='.$package->id.'&date=2026-12-01')
        ->assertOk()
        ->json('data');

    $firstSlot = collect($slots)->firstWhere('available', true);
    expect($firstSlot)->not->toBeNull();

    $q1 = $this->postJson('/api/v1/bookings/quote', [
        'address_id' => $address1->id,
        'booking_type' => 'scheduled',
        'service_package_id' => $package->id,
    ])->assertCreated();

    $this->postJson('/api/v1/bookings', [
        'quote_id' => $q1->json('data.quote_id'),
        'scheduled_start_at' => $firstSlot['start_at'],
    ])->assertCreated();

    // Second customer trying same slot exceeds capacity_limit=1 -> 422.
    Sanctum::actingAs($customer2);

    $q2 = $this->postJson('/api/v1/bookings/quote', [
        'address_id' => $address2->id,
        'booking_type' => 'scheduled',
        'service_package_id' => $package->id,
    ])->assertCreated();

    $this->postJson('/api/v1/bookings', [
        'quote_id' => $q2->json('data.quote_id'),
        'scheduled_start_at' => $firstSlot['start_at'],
    ])->assertUnprocessable()->assertJsonValidationErrors(['scheduled_start_at']);

    Carbon::setTestNow();
});

test('customer can cancel own booking, cannot access others booking, and invalid transitions fail', function () {
    Event::fake([BookingCancelled::class]);

    $owner = User::factory()->phoneOnly()->create();
    $other = User::factory()->phoneOnly()->create();
    $booking = Booking::factory()->create(['customer_id' => $owner->id, 'status' => BookingStatus::Pending]);

    // Invalid direct transition Pending -> Completed throws ValidationException.
    expect(fn () => app(TransitionBookingStatusAction::class)->execute(
        $booking,
        BookingStatus::Completed,
        'system',
    ))->toThrow(ValidationException::class);

    Sanctum::actingAs($other);
    $this->getJson("/api/v1/bookings/{$booking->id}")->assertForbidden();
    $this->postJson("/api/v1/bookings/{$booking->id}/cancel", ['reason_code' => 'test'])->assertForbidden();

    Sanctum::actingAs($owner);
    $this->postJson("/api/v1/bookings/{$booking->id}/cancel", [
        'reason_code' => 'changed_plans',
    ])
        ->assertOk()
        ->assertJsonPath('data.status', BookingStatus::Cancelled->value);

    Event::assertDispatched(BookingCancelled::class);
});
