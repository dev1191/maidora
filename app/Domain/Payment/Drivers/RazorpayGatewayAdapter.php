<?php

namespace App\Domain\Payment\Drivers;

use App\Domain\Payment\Contracts\PaymentGatewayAdapter;
use App\Domain\Payment\Models\Payment;
use App\Domain\Payment\Models\PaymentGateway;
use App\Domain\Payment\Models\Refund;
use Razorpay\Api\Api;
use Razorpay\Api\Payment as RazorpayPayment;
use Razorpay\Api\PaymentLink;

class RazorpayGatewayAdapter implements PaymentGatewayAdapter
{
    public function providerKey(): string
    {
        return 'razorpay';
    }

    /**
     * @return array{provider_order_id: string, checkout_payload: array<string, mixed>}
     */
    public function createCheckout(Payment $payment): array
    {
        $gateway = PaymentGateway::query()->where('code', 'razorpay')->first();
        $keyId = (string) ($gateway?->credential('key_id') ?? config('services.razorpay.key', ''));
        $keySecret = (string) ($gateway?->credential('key_secret') ?? config('services.razorpay.secret', ''));

        $amountMinor = (int) round(((float) $payment->amount) * 100);
        $currency = strtoupper((string) ($payment->currency ?: 'INR'));
        $callbackUrl = url("/api/v1/payments/{$payment->id}?status=success");

        if (app()->environment('testing') || $keyId === '' || $keySecret === '') {
            return [
                'provider_order_id' => "plink_test_{$payment->id}",
                'checkout_payload' => [
                    'provider' => 'razorpay',
                    'payment_link_id' => "plink_test_{$payment->id}",
                    'checkout_url' => $callbackUrl,
                    'callback_url' => $callbackUrl,
                ],
            ];
        }

        new Api($keyId, $keySecret);

        $link = (new PaymentLink)->create([
            'amount' => $amountMinor,
            'currency' => $currency,
            'accept_partial' => false,
            'reference_id' => payment_reference_id('pay', $payment->id),
            'description' => $payment->booking_id !== null
                ? "Maidora Booking #{$payment->booking_id}"
                : "Maidora Service Pack Purchase #{$payment->id}",
            'callback_url' => $callbackUrl,
            'callback_method' => 'get',
            'notes' => [
                'payment_id' => (string) $payment->id,
                'booking_id' => (string) ($payment->booking_id ?? ''),
            ],
        ]);

        return [
            'provider_order_id' => (string) $link['id'],
            'checkout_payload' => [
                'provider' => 'razorpay',
                'payment_link_id' => (string) $link['id'],
                'checkout_url' => (string) $link['short_url'],
                'callback_url' => $callbackUrl,
            ],
        ];
    }

    /**
     * @return array{provider_refund_id: string, response_payload: array<string, mixed>}
     */
    public function refund(Payment $payment, Refund $refund): array
    {
        $gateway = PaymentGateway::query()->where('code', 'razorpay')->first();
        $keyId = (string) ($gateway?->credential('key_id') ?? config('services.razorpay.key', ''));
        $keySecret = (string) ($gateway?->credential('key_secret') ?? config('services.razorpay.secret', ''));

        new Api($keyId, $keySecret);
        $razorpayRefund = (new RazorpayPayment)
            ->fetch((string) $payment->provider_payment_id)
            ->refund(['amount' => (int) round(((float) $refund->amount) * 100)]);

        return [
            'provider_refund_id' => (string) $razorpayRefund['id'],
            'response_payload' => is_array($razorpayRefund) ? $razorpayRefund : $razorpayRefund->toArray(),
        ];
    }

    public function verifyWebhookSignature(string $rawPayload, ?string $signature, ?string $secret = null): bool
    {
        if (! filled($signature) || ! filled($secret)) {
            return false;
        }

        $expected = hash_hmac('sha256', $rawPayload, (string) $secret);

        return hash_equals($expected, (string) $signature);
    }

    public function verifyWebhookRequest(string $rawPayload, array $headers, ?string $secret = null): bool
    {
        $signature = $headers['x-razorpay-signature'] ?? $headers['x-webhook-signature'] ?? null;

        return $this->verifyWebhookSignature($rawPayload, is_string($signature) ? $signature : null, $secret);
    }
}
