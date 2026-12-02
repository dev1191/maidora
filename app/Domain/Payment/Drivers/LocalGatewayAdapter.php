<?php

namespace App\Domain\Payment\Drivers;

use App\Domain\Payment\Contracts\PaymentGatewayAdapter;
use App\Domain\Payment\Models\Payment;
use App\Domain\Payment\Models\Refund;
use Illuminate\Support\Str;

class LocalGatewayAdapter implements PaymentGatewayAdapter
{
    public function __construct(
        private readonly string $driverKey = 'razorpay',
    ) {}

    public function providerKey(): string
    {
        return $this->driverKey;
    }

    public function createCheckout(Payment $payment): array
    {
        $orderId = sprintf('%s_ord_%s', $this->driverKey, Str::lower(Str::random(14)));

        return [
            'provider_order_id' => $orderId,
            'checkout_payload' => [
                'provider' => $this->driverKey,
                'provider_order_id' => $orderId,
                'payment_reference' => $payment->payment_reference,
                'amount' => (float) $payment->amount,
                'currency' => $payment->currency,
            ],
        ];
    }

    public function refund(Payment $payment, Refund $refund): array
    {
        return [
            'provider_refund_id' => sprintf('%s_rfnd_%s', $this->driverKey, Str::lower(Str::random(14))),
            'response_payload' => [
                'provider' => $this->driverKey,
                'payment_id' => $payment->provider_payment_id,
                'refund_reference' => $refund->refund_reference,
                'amount' => (float) $refund->amount,
            ],
        ];
    }

    public function verifyWebhookSignature(string $rawPayload, ?string $signature, ?string $secret = null): bool
    {
        if ($secret === null || trim($secret) === '' || $signature === null || trim($signature) === '') {
            return false;
        }

        $expected = hash_hmac('sha256', $rawPayload, $secret);

        return hash_equals($expected, trim($signature));
    }
}
