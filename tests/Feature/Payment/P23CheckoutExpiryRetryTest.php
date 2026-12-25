<?php

use App\Domain\Booking\Models\Booking;
use App\Domain\Customer\Models\UserAddress;
use App\Domain\Payment\Models\Payment;
use App\Domain\Payment\Models\PaymentGateway;
use App\Domain\Zone\Models\ServiceZone;
use App\Enums\BookingStatus;
use App\Enums\PaymentMethod;
use App\Enums\PaymentStatus;
use App\Enums\UserStatus;
use App\Models\User;
use Carbon\Carbon;
use Laravel\Sanctum\Sanctum;

function makeP23Booking(): array
{
    $zone = ServiceZone::factory()->create([
        'code' => 'P23-'.fake()->unique()->numberBetween(100, 999),
    ]);

    $customer = User::factory()->create(['status' => UserStatus::Active]);
    $address = UserAddress::factory()->create([
        'user_id' => $customer->id,
        'zone_id' => $zone->id,
    ]);

    $booking = Booking::query()->create([
        'booking_number' => 'BK-P23-'.fake()->unique()->numberBetween(1000, 9999),
        'customer_id' => $customer->id,
        'address_id' => $address->id,
        'zone_id' => $zone->id,
        'booking_type' => 'instant',
        'status' => BookingStatus::Searching,
        'scheduled_start_at' => now()->addMinutes(20),
        'scheduled_end_at' => now()->addMinutes(80),
        'duration_minutes' => 60,
        'subtotal' => 500,
        'discount_amount' => 0,
        'tax_amount' => 0,
        'platform_fee' => 0,
        'total_amount' => 500,
        'currency' => 'NPR',
        'pricing_snapshot' => ['subtotal' => 500, 'total' => 500],
        'address_snapshot' => ['line_1' => '123 Test St'],
    ]);

    return compact('zone', 'customer', 'booking');
}

it('checkout includes expires_at in checkout_payload', function () {
    $ctx = makeP23Booking();

    PaymentGateway::query()->create([
        'code' => 'razorpay',
        'name' => 'Razorpay',
        'driver' => 'razorpay',
        'is_active' => true,
        'is_test_mode' => true,
        'credentials' => ['webhook_secret' => 'whsec_test_123'],
        'sort_order' => 1,
    ]);

    Sanctum::actingAs($ctx['customer']);

    $response = $this->postJson('/api/v1/payments/checkout', [
        'booking_id' => $ctx['booking']->id,
        'payment' => ['method' => 'online', 'gateway' => 'razorpay'],
        'idempotency_key' => 'checkout-key-p23-1',
    ])->assertCreated();

    $response->assertJsonStructure(['data' => ['checkout_payload' => ['expires_at']]]);

    $expiresAt = $response->json('data.checkout_payload.expires_at');
    expect($expiresAt)->not->toBeNull();
    expect(Carbon::parse($expiresAt)->isFuture())->toBeTrue();
});

it('retry reuses same payment id and creates new attempt', function () {
    $ctx = makeP23Booking();

    PaymentGateway::query()->create([
        'code' => 'razorpay',
        'name' => 'Razorpay',
        'driver' => 'razorpay',
        'is_active' => true,
        'is_test_mode' => true,
        'credentials' => ['webhook_secret' => 'whsec_test_123'],
        'sort_order' => 1,
    ]);

    Sanctum::actingAs($ctx['customer']);

    $checkoutResponse = $this->postJson('/api/v1/payments/checkout', [
        'booking_id' => $ctx['booking']->id,
        'payment' => ['method' => 'online', 'gateway' => 'razorpay'],
        'idempotency_key' => 'checkout-key-p23-retry-1',
    ])->assertCreated();

    $paymentId = $checkoutResponse->json('data.payment.id');
    $firstAttemptNumber = $checkoutResponse->json('data.attempt.attempt_number');

    $retryResponse = $this->postJson("/api/v1/payments/{$paymentId}/retry", [
        'payment' => ['method' => 'online', 'gateway' => 'razorpay'],
    ])->assertOk();

    // Same payment id
    $retryResponse->assertJsonPath('data.payment.id', $paymentId);

    // New attempt number
    $retryResponse->assertJsonPath('data.attempt.attempt_number', $firstAttemptNumber + 1);
});

it('terminal paid payment cannot be retried', function () {
    $ctx = makeP23Booking();

    PaymentGateway::query()->create([
        'code' => 'razorpay',
        'name' => 'Razorpay',
        'driver' => 'razorpay',
        'is_active' => true,
        'is_test_mode' => true,
        'credentials' => ['webhook_secret' => 'whsec_test_123'],
        'sort_order' => 1,
    ]);

    Sanctum::actingAs($ctx['customer']);

    // Create a payment directly with Paid status
    $payment = Payment::query()->create([
        'booking_id' => $ctx['booking']->id,
        'customer_id' => $ctx['customer']->id,
        'payment_reference' => 'PAY-P23-PAID-1234',
        'payment_method' => PaymentMethod::Razorpay,
        'provider' => 'razorpay',
        'amount' => '500.00',
        'refunded_amount' => '0.00',
        'currency' => 'NPR',
        'status' => PaymentStatus::Paid,
        'idempotency_key' => 'p23-paid-test-1',
        'provider_payment_id' => 'rzp_paid_999',
    ]);

    $this->postJson("/api/v1/payments/{$payment->id}/retry", [
        'payment' => ['method' => 'online', 'gateway' => 'razorpay'],
    ])->assertUnprocessable()
        ->assertJsonValidationErrors(['payment']);
});

it('retry_allowed is false for paid payment', function () {
    $ctx = makeP23Booking();

    $payment = Payment::query()->create([
        'booking_id' => $ctx['booking']->id,
        'customer_id' => $ctx['customer']->id,
        'payment_reference' => 'PAY-P23-ALLOWED-1234',
        'payment_method' => PaymentMethod::Razorpay,
        'provider' => 'razorpay',
        'amount' => '500.00',
        'refunded_amount' => '0.00',
        'currency' => 'NPR',
        'status' => PaymentStatus::Paid,
        'idempotency_key' => 'p23-allowed-test-1',
    ]);

    Sanctum::actingAs($ctx['customer']);

    $this->getJson("/api/v1/payments/{$payment->id}")
        ->assertOk()
        ->assertJsonPath('data.retry_allowed', false);
});

it('retry_allowed is true for pending payment', function () {
    $ctx = makeP23Booking();

    $payment = Payment::query()->create([
        'booking_id' => $ctx['booking']->id,
        'customer_id' => $ctx['customer']->id,
        'payment_reference' => 'PAY-P23-PENDING-1234',
        'payment_method' => PaymentMethod::Razorpay,
        'provider' => 'razorpay',
        'amount' => '500.00',
        'refunded_amount' => '0.00',
        'currency' => 'NPR',
        'status' => PaymentStatus::Pending,
        'idempotency_key' => 'p23-pending-test-1',
    ]);

    Sanctum::actingAs($ctx['customer']);

    $this->getJson("/api/v1/payments/{$payment->id}")
        ->assertOk()
        ->assertJsonPath('data.retry_allowed', true);
});
