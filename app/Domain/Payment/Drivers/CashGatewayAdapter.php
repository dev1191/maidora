<?php

namespace App\Domain\Payment\Drivers;

use App\Domain\Payment\Contracts\PaymentGatewayAdapter;
use App\Domain\Payment\Models\Payment;
use App\Domain\Payment\Models\Refund;
use Illuminate\Support\Str;

class CashGatewayAdapter implements PaymentGatewayAdapter
{
    public function providerKey(): string
    {
        return 'cash';
    }

    public function createCheckout(Payment $payment): array
    {
        return [
            'provider_order_id' => 'cash-'.$payment->payment_reference,
            'checkout_payload' => [
                'mode' => 'cash_on_service',
                'payment_reference' => $payment->payment_reference,
                'amount' => (float) $payment->amount,
                'currency' => $payment->currency,
            ],
        ];
    }

    public function refund(Payment $payment, Refund $refund): array
    {
        return [
            'provider_refund_id' => 'cash-ref-'.Str::uuid()->toString(),
            'response_payload' => [
                'mode' => 'cash_manual',
                'refund_reference' => $refund->refund_reference,
            ],
        ];
    }

    public function verifyWebhookSignature(string $rawPayload, ?string $signature, ?string $secret = null): bool
    {
        return false;
    }
}
