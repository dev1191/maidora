<?php

namespace App\Domain\Payment\Drivers;

use App\Domain\Payment\Contracts\PaymentGatewayAdapter;
use App\Domain\Payment\Models\Payment;
use App\Domain\Payment\Models\PaymentGateway;
use App\Domain\Payment\Models\Refund;
use Stripe\StripeClient;
use Stripe\Webhook;

class StripeGatewayAdapter implements PaymentGatewayAdapter
{
    public function providerKey(): string
    {
        return 'stripe';
    }

    /**
     * @return array{provider_order_id: string, checkout_payload: array<string, mixed>}
     */
    public function createCheckout(Payment $payment): array
    {
        $gateway = PaymentGateway::query()->where('code', 'stripe')->first();
        $secretKey = (string) ($gateway?->credential('secret_key') ?? config('services.stripe.secret', ''));

        $client = new StripeClient($secretKey);
        $amountMinor = (int) round(((float) $payment->amount) * 100);
        $currency = strtolower((string) ($payment->currency ?: 'inr'));

        $successUrl = url("/api/v1/payments/{$payment->id}?status=success&session_id={CHECKOUT_SESSION_ID}");
        $cancelUrl = url("/api/v1/payments/{$payment->id}?status=cancelled");

        $session = $client->checkout->sessions->create([
            'mode' => 'payment',
            'line_items' => [[
                'price_data' => [
                    'currency' => $currency,
                    'unit_amount' => $amountMinor,
                    'product_data' => [
                        'name' => $payment->booking_id !== null
                            ? "Maidora Booking #{$payment->booking_id}"
                            : "Maidora Service Pack Purchase #{$payment->id}",
                    ],
                ],
                'quantity' => 1,
            ]],
            'metadata' => [
                'payment_id' => (string) $payment->id,
                'booking_id' => (string) ($payment->booking_id ?? ''),
            ],
            'success_url' => $successUrl,
            'cancel_url' => $cancelUrl,
        ]);

        return [
            'provider_order_id' => (string) $session->id,
            'checkout_payload' => [
                'provider' => 'stripe',
                'session_id' => (string) $session->id,
                'checkout_url' => (string) $session->url,
                'success_url' => $successUrl,
                'cancel_url' => $cancelUrl,
            ],
        ];
    }

    /**
     * @return array{provider_refund_id: string, response_payload: array<string, mixed>}
     */
    public function refund(Payment $payment, Refund $refund): array
    {
        $gateway = PaymentGateway::query()->where('code', 'stripe')->first();
        $secretKey = (string) ($gateway?->credential('secret_key') ?? config('services.stripe.secret', ''));

        $client = new StripeClient($secretKey);
        $stripeRefund = $client->refunds->create([
            'payment_intent' => (string) $payment->provider_payment_id,
            'amount' => (int) round(((float) $refund->amount) * 100),
        ]);

        return [
            'provider_refund_id' => (string) $stripeRefund->id,
            'response_payload' => $stripeRefund->toArray(),
        ];
    }

    public function verifyWebhookSignature(string $rawPayload, ?string $signature, ?string $secret = null): bool
    {
        if (! filled($signature) || ! filled($secret)) {
            return false;
        }

        try {
            Webhook::constructEvent($rawPayload, (string) $signature, (string) $secret);

            return true;
        } catch (\Throwable) {
            return false;
        }
    }

    public function verifyWebhookRequest(string $rawPayload, array $headers, ?string $secret = null): bool
    {
        $signature = $headers['stripe-signature'] ?? null;

        return $this->verifyWebhookSignature($rawPayload, is_string($signature) ? $signature : null, $secret);
    }
}
