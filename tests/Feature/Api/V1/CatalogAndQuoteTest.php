<?php

use App\Domain\Booking\Models\BookingQuote;
use App\Domain\Catalog\Models\Addon;
use App\Domain\Catalog\Models\PricingRule;
use App\Domain\Catalog\Models\Service;
use App\Domain\Catalog\Models\ServiceCategory;
use App\Domain\Catalog\Models\ServicePackage;
use App\Domain\Catalog\Models\ZoneServiceRule;
use App\Domain\Customer\Models\UserAddress;
use App\Domain\Worker\Models\WorkerProfile;
use App\Domain\Zone\Models\ServiceZone;
use App\Enums\WorkerServiceEligibilityStatus;
use App\Models\User;
use Laravel\Sanctum\Sanctum;

test('catalog endpoints return active categories, services, packages, and hide inactive items', function () {
    $category = ServiceCategory::factory()->create(['active' => true]);
    $activeService = Service::factory()->create(['category_id' => $category->id, 'active' => true]);
    $inactiveService = Service::factory()->create(['category_id' => $category->id, 'active' => false]);
    ServicePackage::factory()->create(['service_id' => $activeService->id, 'active' => true]);

    $this->getJson('/api/v1/catalog/categories')
        ->assertOk()
        ->assertJsonCount(1, 'data');

    $this->getJson('/api/v1/catalog/services')
        ->assertOk()
        ->assertJsonCount(1, 'data')
        ->assertJsonPath('data.0.id', $activeService->id);

    $this->getJson("/api/v1/catalog/services/{$inactiveService->id}")
        ->assertNotFound();
});

test('catalog services support search sorting and pagination', function () {
    $category = ServiceCategory::factory()->create([
        'name' => 'Home Services',
        'active' => true,
    ]);
    $matching = Service::factory()->create([
        'category_id' => $category->id,
        'name' => '2BHK Deep Clean',
        'active' => true,
    ]);
    Service::factory()->create([
        'category_id' => $category->id,
        'name' => 'Garden Care',
        'active' => true,
    ]);

    $this->getJson('/api/v1/catalog/services?q=deep&sort=name&per_page=1')
        ->assertOk()
        ->assertJsonCount(1, 'data')
        ->assertJsonPath('data.0.id', $matching->id)
        ->assertJsonPath('meta.per_page', 1)
        ->assertJsonPath('meta.total', 1);
});

test('quote endpoint calculates package, addons, duration deltas, effective pricing rule, and idempotency', function () {
    $zone = ServiceZone::factory()->create([
        'center_latitude' => 27.7172000,
        'center_longitude' => 85.3240000,
        'dispatch_radius_km' => 6.00,
        'active' => true,
    ]);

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
        'duration_delta_minutes' => 20,
        'active' => true,
    ]);
    $unlinkedAddon = Addon::factory()->create(['price' => '50.00', 'active' => true]);
    $package->addons()->attach($addon->id);

    ZoneServiceRule::query()->create([
        'zone_id' => $zone->id,
        'service_id' => $service->id,
        'active' => true,
        'min_notice_minutes' => 60,
        'instant_enabled' => true,
        'scheduled_enabled' => false,
    ]);

    // +10% zone modifier, 10% tax, policy v2
    PricingRule::factory()->create([
        'zone_id' => $zone->id,
        'service_id' => $service->id,
        'modifier_type' => 'percentage',
        'modifier_value' => '10.00',
        'tax_rate_percent' => '10.00',
        'platform_fee_amount' => '0.00',
        'policy_version' => 'v2',
        'effective_from' => now()->subHour(),
        'effective_until' => now()->addDay(),
        'active' => true,
    ]);

    $customer = User::factory()->phoneOnly()->create();
    $address = UserAddress::factory()->create([
        'user_id' => $customer->id,
        'zone_id' => $zone->id,
        'latitude' => 27.7180,
        'longitude' => 85.3250,
    ]);

    Sanctum::actingAs($customer);

    // Scheduled mode disabled in zone rule -> 422.
    $this->postJson('/api/v1/bookings/quote', [
        'address_id' => $address->id,
        'booking_type' => 'scheduled',
        'service_package_id' => $package->id,
    ])->assertUnprocessable()->assertJsonValidationErrors(['booking_type']);

    // Unlinked add-on -> 422.
    $this->postJson('/api/v1/bookings/quote', [
        'address_id' => $address->id,
        'booking_type' => 'instant',
        'service_package_id' => $package->id,
        'addon_ids' => [$unlinkedAddon->id],
    ])->assertUnprocessable()->assertJsonValidationErrors(['addon_ids']);

    // Valid quote: 500 + 10% (550) + 100 addon = 650 taxable; +10% tax (65) = 715 total; duration = 80 mins.
    $quoteResponse = $this->postJson('/api/v1/bookings/quote', [
        'address_id' => $address->id,
        'booking_type' => 'instant',
        'service_package_id' => $package->id,
        'addon_ids' => [$addon->id],
        'idempotency_key' => 'quote-key-1',
    ]);

    $quoteResponse->assertCreated()
        ->assertJsonPath('data.duration_minutes', 80)
        ->assertJsonPath('data.subtotal', 550)
        ->assertJsonPath('data.addons_total', 100)
        ->assertJsonPath('data.tax_total', 65)
        ->assertJsonPath('data.total', 715)
        ->assertJsonPath('data.policy_version', 'v2');

    // Replay with same idempotency_key returns same quote_id.
    $replay = $this->postJson('/api/v1/bookings/quote', [
        'address_id' => $address->id,
        'booking_type' => 'instant',
        'service_package_id' => $package->id,
        'addon_ids' => [$addon->id],
        'idempotency_key' => 'quote-key-1',
    ])->assertCreated();

    expect($replay->json('data.quote_id'))->toBe($quoteResponse->json('data.quote_id'));
    expect(BookingQuote::query()->count())->toBe(1);
});

test('worker can request service preferences as pending without self-approving', function () {
    $category = ServiceCategory::factory()->create(['active' => true]);
    $service = Service::factory()->create(['category_id' => $category->id, 'active' => true]);

    $user = User::factory()->phoneOnly()->create();
    WorkerProfile::factory()->create(['user_id' => $user->id]);

    Sanctum::actingAs($user);

    $this->patchJson('/api/v1/worker/services', [
        'service_ids' => [$service->id],
    ])
        ->assertOk()
        ->assertJsonPath('data.0.service_id', $service->id)
        ->assertJsonPath('data.0.eligibility_status', WorkerServiceEligibilityStatus::Pending->value);

    $this->getJson('/api/v1/worker/services')
        ->assertOk()
        ->assertJsonCount(1, 'data');
});
