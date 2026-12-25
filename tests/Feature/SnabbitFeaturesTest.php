<?php

use App\Domain\Booking\Models\Booking;
use App\Domain\Payment\Actions\CapturePaymentAction;
use App\Domain\Payment\Models\Payment;
use App\Domain\Worker\Models\WorkerProfile;
use App\Enums\BookingStatus;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Laravel\Sanctum\Sanctum;

uses(RefreshDatabase::class);

it('saves and returns home preferences on customer addresses', function () {
    $customer = User::factory()->create();
    Sanctum::actingAs($customer);

    $response = $this->postJson('/api/v1/addresses', [
        'label' => 'Home',
        'address_text' => 'Flat 1128, Tower C',
        'latitude' => 28.6304,
        'longitude' => 77.4197,
        'home_preferences' => [
            'allow_charging' => true,
            'allow_water' => true,
            'allow_washroom' => false,
        ],
    ]);

    $response->assertCreated()
        ->assertJsonPath('data.home_preferences.allow_charging', true)
        ->assertJsonPath('data.home_preferences.allow_washroom', false);
});

it('allows customers to favorite and unfavorite workers', function () {
    $customer = User::factory()->create();
    $workerUser = User::factory()->create();
    $worker = WorkerProfile::factory()->create(['user_id' => $workerUser->id]);

    Sanctum::actingAs($customer);

    $this->postJson("/api/v1/workers/{$worker->id}/favorite")
        ->assertCreated()
        ->assertJsonPath('data.favorited', true);

    $this->getJson('/api/v1/favorites/workers')
        ->assertOk()
        ->assertJsonCount(1, 'data');

    $this->deleteJson("/api/v1/workers/{$worker->id}/favorite")
        ->assertOk()
        ->assertJsonPath('data.favorited', false);
});

it('allows customers to tip and extend a booking', function () {
    $customer = User::factory()->create();
    $booking = Booking::factory()->create([
        'customer_id' => $customer->id,
        'duration_minutes' => 60,
        'status' => BookingStatus::InProgress,
    ]);

    Sanctum::actingAs($customer);

    $this->postJson("/api/v1/bookings/{$booking->id}/tip", [
        'tip' => ['amount_minor' => 50, 'currency' => 'NPR'],
        'payment' => ['method' => 'online', 'gateway' => 'razorpay'],
    ])
        ->assertCreated()
        ->assertJsonPath('data.tip_amount', 50)
        ->assertJsonStructure(['data' => ['payment_id', 'payment_status', 'checkout_payload']]);

    $extendResponse = $this->postJson("/api/v1/bookings/{$booking->id}/extend", [
        'minutes' => 30,
        'payment' => ['method' => 'online', 'gateway' => 'razorpay'],
    ])
        ->assertCreated()
        ->assertJsonPath('data.minutes', 30)
        ->assertJsonPath('data.payment_status', 'pending')
        ->assertJsonStructure(['data' => ['payment_id', 'payment_status', 'checkout_payload', 'price']]);

    // Minutes are applied only once the extension payment is captured.
    expect($booking->fresh()->duration_minutes)->toBe(60);

    app(CapturePaymentAction::class)->execute(
        Payment::query()->findOrFail($extendResponse->json('data.payment_id'))
    );

    expect($booking->fresh()->duration_minutes)->toBe(90)
        ->and((int) $booking->fresh()->extended_minutes)->toBe(30);
});

it('returns worker verification certificate', function () {
    $customer = User::factory()->create();
    $workerUser = User::factory()->create(['name' => 'Chandra Kali']);
    $worker = WorkerProfile::factory()->create([
        'user_id' => $workerUser->id,
        'rating_average' => 4.7,
        'rating_count' => 180,
        'approval_status' => 'approved',
        'approved_at' => now(),
    ]);

    Sanctum::actingAs($customer);

    $this->getJson("/api/v1/workers/{$worker->id}/verification-certificate")
        ->assertOk()
        ->assertJsonPath('data.name', 'Chandra Kali')
        ->assertJsonPath('data.rating_count', 180)
        ->assertJsonPath('data.identity_verified', true);
});

it('allows customers to list and purchase service packs', function () {
    $customer = User::factory()->create();
    $packId = DB::table('service_packs')->insertGetId([
        'name' => 'Starter Pack',
        'visit_count' => 3,
        'duration_minutes' => 60,
        'validity_days' => 30,
        'price' => 99,
        'original_price' => 897,
        'is_active' => true,
        'created_at' => now(),
        'updated_at' => now(),
    ]);

    Sanctum::actingAs($customer);

    $this->getJson('/api/v1/packs')
        ->assertOk()
        ->assertJsonCount(1, 'data');

    $this->postJson("/api/v1/packs/{$packId}/purchase", [
        'payment' => ['method' => 'cash'],
    ])
        ->assertCreated()
        ->assertJsonPath('data.remaining_visits', 3);

    $this->getJson('/api/v1/me/packs')
        ->assertOk()
        ->assertJsonCount(1, 'data');
});
