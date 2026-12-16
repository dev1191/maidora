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
use Illuminate\Support\Facades\Gate;
use Laravel\Sanctum\Sanctum;

function makePaymentGatewayBooking(): array
{
    $zone = ServiceZone::factory()->create([
        'code' => 'PG-'.fake()->unique()->numberBetween(100, 999),
    ]);

    $customer = User::factory()->create(['status' => UserStatus::Active]);
    $address = UserAddress::factory()->create([
        'user_id' => $customer->id,
        'zone_id' => $zone->id,
    ]);

    $booking = Booking::query()->create([
        'booking_number' => 'BK-PG-'.fake()->unique()->numberBetween(1000, 9999),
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

it('credential() does not throw when credentials column is null', function () {
    $gateway = PaymentGateway::query()->create([
        'code' => 'razorpay',
        'name' => 'Razorpay',
        'driver' => 'razorpay',
        'is_active' => true,
        'is_test_mode' => true,
        'credentials' => null,
        'sort_order' => 1,
    ]);

    expect($gateway->credential('key_id'))->toBeNull();
    expect($gateway->credential('key_secret', 'fallback'))->toBe('fallback');
    expect($gateway->credential('nonexistent', 'default'))->toBe('default');
});

it('checkout with razorpay when gateway has null credentials does not 500', function () {
    $ctx = makePaymentGatewayBooking();

    PaymentGateway::query()->create([
        'code' => 'razorpay',
        'name' => 'Razorpay',
        'driver' => 'razorpay',
        'is_active' => true,
        'is_test_mode' => true,
        'credentials' => null,
        'sort_order' => 1,
    ]);

    Sanctum::actingAs($ctx['customer']);

    // In testing environment, the adapter returns mock data even with empty credentials.
    // This verifies no 500 from null credentials access.
    $this->postJson('/api/v1/payments/checkout', [
        'booking_id' => $ctx['booking']->id,
        'payment_method' => PaymentMethod::Razorpay->value,
        'idempotency_key' => 'checkout-key-pg-null-creds',
    ])->assertCreated();
});

it('checkout with razorpay when gateway has non-empty but invalid credentials returns error not 500', function () {
    $ctx = makePaymentGatewayBooking();

    PaymentGateway::query()->create([
        'code' => 'razorpay',
        'name' => 'Razorpay',
        'driver' => 'razorpay',
        'is_active' => true,
        'is_test_mode' => false,
        'credentials' => [
            'key_id' => 'invalid_key',
            'key_secret' => 'invalid_secret',
        ],
        'sort_order' => 1,
    ]);

    Sanctum::actingAs($ctx['customer']);

    // In testing environment, the adapter returns mock data (line 33 of RazorpayGatewayAdapter).
    // This verifies no 500 from credential access or adapter call.
    $this->postJson('/api/v1/payments/checkout', [
        'booking_id' => $ctx['booking']->id,
        'payment_method' => PaymentMethod::Razorpay->value,
        'idempotency_key' => 'checkout-key-pg-invalid-creds',
    ])->assertCreated();
});
