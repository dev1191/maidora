<?php

use App\Domain\Booking\Models\Booking;
use App\Domain\Customer\Models\UserAddress;
use App\Domain\Payment\Models\Payment;
use App\Domain\Zone\Models\ServiceZone;
use App\Enums\BookingStatus;
use App\Enums\PaymentMethod;
use App\Enums\PaymentStatus;
use App\Enums\UserStatus;
use App\Models\User;
use Laravel\Sanctum\Sanctum;

function makeP22Booking(): array
{
    $zone = ServiceZone::factory()->create([
        'code' => 'P22-'.fake()->unique()->numberBetween(100, 999),
    ]);

    $customer = User::factory()->create(['status' => UserStatus::Active]);
    $address = UserAddress::factory()->create([
        'user_id' => $customer->id,
        'zone_id' => $zone->id,
    ]);

    $booking = Booking::query()->create([
        'booking_number' => 'BK-P22-'.fake()->unique()->numberBetween(1000, 9999),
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

it('rejects wallet payment method at checkout via enum validation', function () {
    $ctx = makeP22Booking();

    Sanctum::actingAs($ctx['customer']);

    // 'wallet' is not a PaymentMethod enum case, so Rule::enum rejects it
    $this->postJson('/api/v1/payments/checkout', [
        'booking_id' => $ctx['booking']->id,
        'payment' => ['method' => 'wallet'],
    ])
        ->assertUnprocessable()
        ->assertJsonValidationErrors(['payment.method']);
});

it('rejects wallet payment method at retry', function () {
    $ctx = makeP22Booking();

    // Create a payment record directly (bypassing gateway-dependent checkout)
    $payment = Payment::query()->create([
        'booking_id' => $ctx['booking']->id,
        'customer_id' => $ctx['customer']->id,
        'payment_reference' => 'PAY-P22-TEST-1234',
        'payment_method' => PaymentMethod::Razorpay,
        'provider' => 'razorpay',
        'amount' => '500.00',
        'refunded_amount' => '0.00',
        'currency' => 'NPR',
        'status' => PaymentStatus::Pending,
        'idempotency_key' => 'p22-retry-test-1',
    ]);

    Sanctum::actingAs($ctx['customer']);

    // Try to retry with wallet - should be rejected
    $this->postJson("/api/v1/payments/{$payment->id}/retry", [
        'payment' => ['method' => 'wallet'],
    ])
        ->assertUnprocessable()
        ->assertJsonValidationErrors(['payment.method']);
});
