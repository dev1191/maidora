<?php

use App\Domain\Booking\Models\Booking;
use App\Domain\Payment\Drivers\PayPalGatewayAdapter;
use App\Domain\Payment\Jobs\ReconcilePaymentJob;
use App\Domain\Payment\Models\Payment;
use App\Domain\Payment\Models\PaymentGateway;
use App\Domain\Payment\Models\WebhookEvent;
use App\Enums\PaymentStatus;
use App\Enums\WebhookEventStatus;
use App\Models\User;

function payPalWebhookGateway(string $webhookId = 'WH-TEST-123'): void
{
    PaymentGateway::query()->create([
        'code' => 'paypal',
        'name' => 'PayPal',
        'driver' => 'paypal',
        'is_active' => true,
        'is_test_mode' => true,
        'credentials' => [
            'client_id' => 'test-client',
            'client_secret' => 'test-secret',
            'webhook_id' => $webhookId,
        ],
        'sort_order' => 3,
    ]);
}

/**
 * @return array{0: Payment, 1: array<string, mixed>}
 */
function payPalCaptureContext(string $reference = 'PAY-PAYPAL-001', string $orderId = 'ORDER-PAYPAL-1'): array
{
    $customer = User::factory()->create();
    $booking = Booking::factory()->create(['customer_id' => $customer->id]);

    $payment = Payment::query()->create([
        'booking_id' => $booking->id,
        'customer_id' => $customer->id,
        'payment_reference' => $reference,
        'payment_method' => 'stripe',
        'provider' => 'paypal',
        'amount' => '500.00',
        'refunded_amount' => '0.00',
        'currency' => 'USD',
        'status' => PaymentStatus::Pending,
    ]);

    $payment->attempts()->create([
        'attempt_number' => 1,
        'provider' => 'paypal',
        'provider_order_id' => $orderId,
        'status' => 'initiated',
        'request_payload' => ['amount' => 500.0, 'currency' => 'USD'],
    ]);

    $payload = [
        'id' => 'WH-EVENT-PAYPAL-1',
        'event_type' => 'PAYMENT.CAPTURE.COMPLETED',
        'resource' => [
            'id' => 'CAPTURE-PAYPAL-1',
            'supplementary_data' => ['related_ids' => ['order_id' => $orderId]],
            'purchase_units' => [[
                'reference_id' => "pay_{$payment->id}",
                'payments' => [
                    'captures' => [[
                        'id' => 'CAPTURE-PAYPAL-1',
                        'amount' => ['value' => '500.00', 'currency_code' => 'USD'],
                    ]],
                ],
            ]],
        ],
    ];

    return [$payment, $payload];
}

it('fails closed for paypal webhook verification without transmission headers', function (): void {
    payPalWebhookGateway();

    $adapter = new PayPalGatewayAdapter;

    expect($adapter->verifyWebhookRequest('{}', [], 'WH-TEST-123'))->toBeFalse()
        ->and($adapter->verifyWebhookRequest('{}', [
            'paypal-transmission-id' => 'tx-1',
            'paypal-transmission-time' => '2026-12-22T00:00:00Z',
            'paypal-cert-url' => 'https://api.sandbox.paypal.com/v1/notifications/certs/CERT-204gYyPwMGVjEoVjqOa5T8B',
            'paypal-transmission-sig' => 'bogus-signature',
        ], 'WH-TEST-123'))->toBeFalse()
        ->and($adapter->verifyWebhookSignature('{}', 'bogus'))->toBeFalse();
});

it('rejects paypal webhooks at the HTTP layer without valid transmission headers', function (): void {
    payPalWebhookGateway();
    [$payment, $payload] = payPalCaptureContext();

    $this->postJson('/api/v1/payments/webhooks/paypal', $payload, [
        'X-Webhook-Signature' => 'anything',
    ])->assertStatus(401);

    expect(WebhookEvent::query()->where('provider', 'paypal')->exists())->toBeFalse()
        ->and($payment->fresh()->status)->toBe(PaymentStatus::Pending);
});

it('captures a verified paypal webhook matched by provider order id', function (): void {
    payPalWebhookGateway();
    [$payment, $payload] = payPalCaptureContext();

    $event = WebhookEvent::query()->create([
        'provider' => 'paypal',
        'provider_event_id' => 'WH-EVENT-PAYPAL-1',
        'event_type' => 'PAYMENT.CAPTURE.COMPLETED',
        'signature_valid' => true,
        'status' => WebhookEventStatus::Pending,
        'payload' => $payload,
    ]);

    app()->call([new ReconcilePaymentJob($event->id), 'handle']);

    expect($payment->fresh()->status)->toBe(PaymentStatus::Paid)
        ->and($payment->fresh()->provider_payment_id)->toBe('CAPTURE-PAYPAL-1');
});

it('does not capture when the paypal order id does not bind to the payment attempt', function (): void {
    payPalWebhookGateway();
    [$payment, $payload] = payPalCaptureContext(orderId: 'ORDER-OTHER');

    $payload['resource']['supplementary_data']['related_ids']['order_id'] = 'ORDER-UNKNOWN';

    $event = WebhookEvent::query()->create([
        'provider' => 'paypal',
        'provider_event_id' => 'WH-EVENT-PAYPAL-2',
        'event_type' => 'PAYMENT.CAPTURE.COMPLETED',
        'signature_valid' => true,
        'status' => WebhookEventStatus::Pending,
        'payload' => $payload,
    ]);

    app()->call([new ReconcilePaymentJob($event->id), 'handle']);

    expect($payment->fresh()->status)->toBe(PaymentStatus::Pending)
        ->and($event->fresh()->status)->toBe(WebhookEventStatus::Ignored);
});

it('ignores webhook events without any payment identifier instead of capturing an arbitrary payment', function (): void {
    $customer = User::factory()->create();
    $booking = Booking::factory()->create(['customer_id' => $customer->id]);
    $payment = Payment::query()->create([
        'booking_id' => $booking->id,
        'customer_id' => $customer->id,
        'payment_reference' => 'PAY-UNTOUCHED',
        'payment_method' => 'razorpay',
        'provider' => 'razorpay',
        'amount' => '100.00',
        'refunded_amount' => '0.00',
        'currency' => 'INR',
        'status' => PaymentStatus::Pending,
    ]);

    $event = WebhookEvent::query()->create([
        'provider' => 'razorpay',
        'provider_event_id' => 'evt_no_identifiers',
        'event_type' => 'payment.captured',
        'signature_valid' => true,
        'status' => WebhookEventStatus::Pending,
        'payload' => ['event_type' => 'payment.captured'],
    ]);

    app()->call([new ReconcilePaymentJob($event->id), 'handle']);

    expect($payment->fresh()->status)->toBe(PaymentStatus::Pending)
        ->and($event->fresh()->status)->toBe(WebhookEventStatus::Ignored);
});
