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

        $payment->loadMissing('customer.addresses', 'booking');

        $customer = $payment->customer;
        $email = $customer?->email;
        $name = $customer?->name;

        $addressLine1 = null;
        $defaultAddress = $customer?->addresses?->where('is_default', true)->first()
            ?? $customer?->addresses?->first();
        if ($defaultAddress) {
            $addressLine1 = $defaultAddress->address_text;
        } elseif ($payment->booking?->address_snapshot['address_text'] ?? null) {
            $addressLine1 = (string) $payment->booking->address_snapshot['address_text'];
        }

        $stripeCustomerId = null;
        if (filled($email)) {
            try {
                $stripeCustomerId = $this->findOrCreateStripeCustomer(
                    $client,
                    $email,
                    $name,
                    $addressLine1,
                );
            } catch (\Throwable $e) {
                // Fall back to email-only prefill so checkout still works.
                $stripeCustomerId = null;
            }
        }

        $successUrl = url("/api/v1/payments/{$payment->id}?status=success&session_id={CHECKOUT_SESSION_ID}");
        $cancelUrl = url("/api/v1/payments/{$payment->id}?status=cancelled");

        $sessionParams = [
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
        ];

        if (filled($stripeCustomerId)) {
            $sessionParams['customer'] = $stripeCustomerId;
            $sessionParams['customer_update'] = [
                'address' => 'auto',
                'shipping' => 'auto',
                'name' => 'auto',
            ];
        } elseif (filled($email)) {
            $sessionParams['customer_email'] = $email;
        }

        $session = $client->checkout->sessions->create($sessionParams);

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

    /**
     * Reuse an existing Stripe Customer for this email, or create one carrying
     * the customer's name and address line so Checkout pre-fills email +
     * address on the payment page.
     *
     * @return string|null Stripe Customer id, or null when it cannot be resolved
     */
    private function findOrCreateStripeCustomer(
        StripeClient $client,
        string $email,
        ?string $name,
        ?string $line1,
    ): ?string {
        $existing = $client->customers->search([
            'query' => "email:'{$email}'",
            'limit' => 1,
        ]);

        $stripeCustomer = $existing->data[0] ?? null;
        if ($stripeCustomer !== null) {
            return (string) $stripeCustomer->id;
        }

        $create = [
            'email' => $email,
        ];
        if (filled($name)) {
            $create['name'] = $name;
        }
        if (filled($line1)) {
            $create['address'] = ['line1' => $line1];
        }

        $created = $client->customers->create($create);

        return (string) $created->id;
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
