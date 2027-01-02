<?php

declare(strict_types=1);

namespace App\Domain\Payment\Actions;

use App\Domain\Payment\Models\Payment;
use App\Domain\Payment\Models\PaymentAttempt;
use App\Domain\Payment\Models\PaymentGateway;
use App\Settings\GeneralSettings;
use App\Settings\PricingSettings;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class BuildSdkCheckoutPayloadAction
{
    public function __construct(
        private readonly GeneralSettings $generalSettings,
        private readonly PricingSettings $pricingSettings,
    ) {}

    /**
     * Build the spec-compliant `checkout` payload for native SDK mode.
     * Returns null if SDK data cannot be built so caller can fall back to web mode.
     *
     * @return array<string, mixed>|null
     */
    public function execute(
        Payment $payment,
        PaymentAttempt $attempt,
        PaymentGateway $gateway,
        string $purpose = 'booking',
        ?string $webCheckoutUrl = null,
    ): ?array {
        $amountMinor = (int) round(((float) $payment->amount) * 100);
        $currency = strtoupper((string) ($payment->currency ?: default_currency('INR')));
        $expiresAt = $payment->checkout_expires_at ?? now()->addMinutes(30);

        $sdk = match ($gateway->driver) {
            'razorpay' => $this->buildRazorpay($payment, $attempt, $gateway, $amountMinor, $currency),
            'stripe' => $this->buildStripe($payment, $attempt, $gateway, $amountMinor, $currency),
            'paypal' => $this->buildPayPal($payment, $attempt, $gateway, $currency),
            default => null,
        };

        if ($sdk === null) {
            return null;
        }

        $attempt->update(['mode' => 'sdk']);

        return [
            'mode' => 'sdk',
            'provider' => $gateway->driver,
            'payment_id' => $payment->id,
            'attempt_id' => $attempt->id,
            'payment_reference' => $payment->payment_reference,
            'purpose' => $purpose,
            'amount_minor' => $amountMinor,
            'currency' => $currency,
            'expires_at' => $expiresAt->toIso8601String(),
            'checkout_url' => $webCheckoutUrl,
            'return_url_prefix' => $this->pricingSettings->payment_return_url_prefix ?: url('/api/v1/payments/'),
            'sdk' => $sdk,
        ];
    }

    /**
     * @return array<string, mixed>|null
     */
    private function buildRazorpay(
        Payment $payment,
        PaymentAttempt $attempt,
        PaymentGateway $gateway,
        int $amountMinor,
        string $currency,
    ): ?array {
        $keyId = (string) $gateway->credential('key_id', '');
        $keySecret = (string) $gateway->credential('key_secret', '');

        if ($keyId === '' || $keySecret === '') {
            return null;
        }

        $response = Http::withBasicAuth($keyId, $keySecret)
            ->timeout(15)
            ->post('https://api.razorpay.com/v1/orders', [
                'amount' => $amountMinor,
                'currency' => $currency,
                'receipt' => (string) $payment->payment_reference,
                'notes' => [
                    'payment_id' => (string) $payment->id,
                    'booking_id' => (string) ($payment->booking_id ?? ''),
                ],
            ]);

        if (! $response->successful()) {
            Log::warning('Razorpay SDK order creation failed', [
                'payment_id' => $payment->id,
                'status' => $response->status(),
                'body' => $response->body(),
            ]);

            return null;
        }

        $orderId = (string) $response->json('id');
        if ($orderId === '') {
            return null;
        }

        $attempt->update(['provider_order_id' => $orderId]);
        $user = $payment->user;

        return [
            'razorpay' => [
                'key_id' => $keyId,
                'order_id' => $orderId,
                'amount_minor' => $amountMinor,
                'currency' => $currency,
                'name' => $this->generalSettings->platform_name ?: config('app.name', 'Maidora'),
                'description' => "Payment {$payment->payment_reference}",
                'image_url' => null,
                'prefill' => [
                    'name' => $user?->name,
                    'email' => $user?->email,
                    'contact' => $user?->phone,
                ],
                'notes' => [
                    'payment_id' => (string) $payment->id,
                    'booking_id' => (string) ($payment->booking_id ?? ''),
                ],
                'theme_color' => '#14532d',
                'timeout_seconds' => 1500,
                'readonly' => null,
            ],
        ];
    }

    /**
     * @return array<string, mixed>|null
     */
    private function buildStripe(
        Payment $payment,
        PaymentAttempt $attempt,
        PaymentGateway $gateway,
        int $amountMinor,
        string $currency,
    ): ?array {
        $publishableKey = (string) $gateway->credential('publishable_key', '');
        $secretKey = (string) $gateway->credential('secret_key', '');

        if ($publishableKey === '' || $secretKey === '') {
            return null;
        }

        $response = Http::asForm()
            ->withToken($secretKey)
            ->timeout(15)
            ->post('https://api.stripe.com/v1/payment_intents', [
                'amount' => $amountMinor,
                'currency' => strtolower($currency),
                'automatic_payment_methods[enabled]' => 'true',
                'metadata[payment_id]' => (string) $payment->id,
                'metadata[payment_reference]' => (string) $payment->payment_reference,
            ]);

        if (! $response->successful()) {
            Log::warning('Stripe SDK PaymentIntent creation failed', [
                'payment_id' => $payment->id,
                'status' => $response->status(),
                'body' => $response->body(),
            ]);

            return null;
        }

        $intentId = (string) $response->json('id');
        $clientSecret = (string) $response->json('client_secret');
        if ($intentId === '' || $clientSecret === '') {
            return null;
        }

        $attempt->update(['provider_order_id' => $intentId]);
        $config = $gateway->config ?? [];
        $user = $payment->user;

        return [
            'stripe' => [
                'publishable_key' => $publishableKey,
                'payment_intent_id' => $intentId,
                'payment_intent_client_secret' => $clientSecret,
                'customer_id' => null,
                'ephemeral_key_secret' => null,
                'merchant_display_name' => $this->generalSettings->platform_name ?: config('app.name', 'Maidora'),
                'merchant_country_code' => (string) ($config['merchant_country_code'] ?? 'IN'),
                'currency' => $currency,
                'google_pay' => [
                    'enabled' => (bool) ($config['google_pay_enabled'] ?? false),
                    'test_env' => (bool) $gateway->is_test_mode,
                ],
                'apple_pay' => [
                    'merchant_identifier' => $config['merchant_identifier'] ?? null,
                ],
                'stripe_account_id' => null,
                'billing_details' => [
                    'name' => $user?->name,
                    'email' => $user?->email,
                    'phone' => $user?->phone,
                ],
            ],
        ];
    }

    /**
     * @return array<string, mixed>|null
     */
    private function buildPayPal(
        Payment $payment,
        PaymentAttempt $attempt,
        PaymentGateway $gateway,
        string $currency,
    ): ?array {
        $clientId = (string) $gateway->credential('client_id', '');
        $clientSecret = (string) $gateway->credential('client_secret', '');
        $merchantId = (string) (($gateway->config ?? [])['merchant_id'] ?? '');

        if ($clientId === '' || $clientSecret === '' || $merchantId === '') {
            return null;
        }

        $baseUrl = $gateway->is_test_mode ? 'https://api-m.sandbox.paypal.com' : 'https://api-m.paypal.com';

        $tokenRes = Http::asForm()
            ->withBasicAuth($clientId, $clientSecret)
            ->timeout(15)
            ->post("{$baseUrl}/v1/oauth2/token", ['grant_type' => 'client_credentials']);

        if (! $tokenRes->successful()) {
            return null;
        }

        $orderRes = Http::withToken((string) $tokenRes->json('access_token'))
            ->timeout(15)
            ->post("{$baseUrl}/v2/checkout/orders", [
                'intent' => 'CAPTURE',
                'purchase_units' => [[
                    'reference_id' => (string) $payment->payment_reference,
                    'custom_id' => (string) $payment->id,
                    'amount' => [
                        'currency_code' => $currency,
                        'value' => number_format((float) $payment->amount, 2, '.', ''),
                    ],
                ]],
            ]);

        if (! $orderRes->successful()) {
            Log::warning('PayPal SDK order creation failed', [
                'payment_id' => $payment->id,
                'status' => $orderRes->status(),
                'body' => $orderRes->body(),
            ]);

            return null;
        }

        $orderId = (string) $orderRes->json('id');
        if ($orderId === '') {
            return null;
        }

        $attempt->update(['provider_order_id' => $orderId]);

        return [
            'paypal' => [
                'client_id' => $clientId,
                'merchant_id' => $merchantId,
                'environment' => $gateway->is_test_mode ? 'sandbox' : 'live',
                'order_id' => $orderId,
                'user_action' => 'PAY_NOW',
                'payer_email' => $payment->user?->email,
            ],
        ];
    }
}
