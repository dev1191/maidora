<?php

use App\Domain\Booking\Models\Booking;
use App\Domain\Customer\Models\UserAddress;
use App\Domain\Payment\Actions\CapturePaymentAction;
use App\Domain\Payment\Models\Payment;
use App\Domain\Payment\Models\PaymentGateway;
use App\Domain\Zone\Models\ServiceZone;
use App\Enums\BookingStatus;
use App\Enums\PaymentMethod;
use App\Enums\PaymentStatus;
use App\Models\User;

function makeBookingWithPendingPayment(): array
{
    $zone = ServiceZone::factory()->create();

    $customer = User::factory()->create();
    $address = UserAddress::factory()->create([
        'user_id' => $customer->id,
        'zone_id' => $zone->id,
    ]);

    $booking = Booking::query()->create([
        'booking_number' => 'BK-CAP-'.fake()->unique()->numberBetween(1000, 9999),
        'customer_id' => $customer->id,
        'address_id' => $address->id,
        'zone_id' => $zone->id,
        'booking_type' => 'instant',
        'status' => BookingStatus::Pending,
        'duration_minutes' => 60,
        'currency' => 'NPR',
        'subtotal' => '500.00',
        'total_amount' => '500.00',
        'pricing_snapshot' => ['subtotal' => 500, 'total' => 500],
        'address_snapshot' => ['label' => 'Home', 'address_text' => 'Kathmandu'],
        'payment_status' => PaymentStatus::Unpaid,
    ]);

    $payment = Payment::query()->create([
        'booking_id' => $booking->id,
        'customer_id' => $customer->id,
        'payment_reference' => 'PAY-CAP-'.fake()->unique()->numberBetween(1000, 9999),
        'payment_method' => PaymentMethod::Razorpay,
        'provider' => 'razorpay',
        'amount' => '500.00',
        'refunded_amount' => '0.00',
        'currency' => 'NPR',
        'status' => PaymentStatus::Pending,
    ]);

    return compact('booking', 'payment');
}

function makeRazorpayGateway(string $secret = 'whsec_test_123'): void
{
    PaymentGateway::query()->create([
        'code' => 'razorpay',
        'name' => 'Razorpay',
        'driver' => 'razorpay',
        'is_active' => true,
        'is_test_mode' => true,
        'credentials' => ['key_secret' => $secret, 'webhook_secret' => $secret],
        'sort_order' => 1,
    ]);
}

it('marks the related booking payment_status as paid when capturing a payment', function () {
    $ctx = makeBookingWithPendingPayment();

    app(CapturePaymentAction::class)->execute($ctx['payment']);

    expect($ctx['payment']->fresh()->status)->toBe(PaymentStatus::Paid)
        ->and($ctx['booking']->fresh()->payment_status)->toBe(PaymentStatus::Paid);
});

it('is idempotent and keeps the booking payment_status paid when re-capturing', function () {
    $ctx = makeBookingWithPendingPayment();

    app(CapturePaymentAction::class)->execute($ctx['payment']);
    app(CapturePaymentAction::class)->execute($ctx['payment']);

    expect($ctx['payment']->fresh()->status)->toBe(PaymentStatus::Paid)
        ->and($ctx['booking']->fresh()->payment_status)->toBe(PaymentStatus::Paid);
});

it('captures payment via razorpay callback when webhook was missed (valid signature)', function () {
    makeRazorpayGateway();
    $ctx = makeBookingWithPendingPayment();

    $orderId = 'order_'.$ctx['payment']->id;
    $paymentId = 'pay_'.$ctx['payment']->id;
    $secret = 'whsec_test_123';
    $signature = hash_hmac('sha256', "{$orderId}|{$paymentId}", $secret);

    $ctx['payment']->attempts()->create([
        'attempt_number' => 1,
        'provider' => 'razorpay',
        'provider_order_id' => $orderId,
        'amount' => $ctx['payment']->amount,
        'currency' => $ctx['payment']->currency,
        'status' => 'pending',
    ]);

    $this->getJson('/api/v1/payments/'.$ctx['payment']->id.'?status=success&razorpay_order_id='.urlencode($orderId).'&razorpay_payment_id='.urlencode($paymentId).'&razorpay_signature='.urlencode($signature))
        ->assertOk();

    expect($ctx['payment']->fresh()->status)->toBe(PaymentStatus::Paid)
        ->and($ctx['booking']->fresh()->payment_status)->toBe(PaymentStatus::Paid);
});

it('does not capture payment via razorpay callback with invalid signature', function () {
    makeRazorpayGateway();
    $ctx = makeBookingWithPendingPayment();

    $this->getJson('/api/v1/payments/'.$ctx['payment']->id.'?status=success&razorpay_order_id=order_'.$ctx['payment']->id.'&razorpay_payment_id=pay_'.$ctx['payment']->id.'&razorpay_signature=invalid_signature')
        ->assertOk();

    expect($ctx['payment']->fresh()->status)->toBe(PaymentStatus::Pending)
        ->and($ctx['booking']->fresh()->payment_status)->toBe(PaymentStatus::Unpaid);
});

it('does not capture already-paid payment via razorpay callback', function () {
    makeRazorpayGateway();
    $ctx = makeBookingWithPendingPayment();

    app(CapturePaymentAction::class)->execute($ctx['payment']);

    $orderId = 'order_'.$ctx['payment']->id;
    $paymentId = 'pay_'.$ctx['payment']->id;
    $secret = 'whsec_test_123';
    $signature = hash_hmac('sha256', "{$orderId}|{$paymentId}", $secret);

    $ctx['payment']->attempts()->create([
        'attempt_number' => 1,
        'provider' => 'razorpay',
        'provider_order_id' => $orderId,
        'amount' => $ctx['payment']->amount,
        'currency' => $ctx['payment']->currency,
        'status' => 'pending',
    ]);

    $this->getJson('/api/v1/payments/'.$ctx['payment']->id.'?status=success&razorpay_order_id='.urlencode($orderId).'&razorpay_payment_id='.urlencode($paymentId).'&razorpay_signature='.urlencode($signature))
        ->assertOk();

    expect($ctx['payment']->fresh()->status)->toBe(PaymentStatus::Paid);
});

it('stripe callback without session_id does not crash and keeps payment pending', function () {
    $ctx = makeBookingWithPendingPayment();

    $this->getJson('/api/v1/payments/'.$ctx['payment']->id.'?status=success')
        ->assertOk();

    expect($ctx['payment']->fresh()->status)->toBe(PaymentStatus::Pending);
});

it('stripe callback without stripe secret key does not crash and keeps payment pending', function () {
    $ctx = makeBookingWithPendingPayment();

    $this->getJson('/api/v1/payments/'.$ctx['payment']->id.'?status=success&session_id=cs_test_123')
        ->assertOk();

    expect($ctx['payment']->fresh()->status)->toBe(PaymentStatus::Pending);
});

it('paypal callback without token does not crash and keeps payment pending', function () {
    $ctx = makeBookingWithPendingPayment();

    $this->getJson('/api/v1/payments/'.$ctx['payment']->id.'?status=success')
        ->assertOk();

    expect($ctx['payment']->fresh()->status)->toBe(PaymentStatus::Pending);
});

it('paypal callback without paypal credentials does not crash and keeps payment pending', function () {
    $ctx = makeBookingWithPendingPayment();

    $this->getJson('/api/v1/payments/'.$ctx['payment']->id.'?status=success&token=ORDER_TEST_123')
        ->assertOk();

    expect($ctx['payment']->fresh()->status)->toBe(PaymentStatus::Pending);
});
