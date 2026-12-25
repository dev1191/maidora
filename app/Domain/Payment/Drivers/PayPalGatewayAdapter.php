<?php

namespace App\Domain\Payment\Drivers;

use App\Domain\Payment\Contracts\PaymentGatewayAdapter;
use App\Domain\Payment\Models\Payment;
use App\Domain\Payment\Models\PaymentGateway;
use App\Domain\Payment\Models\Refund;
use Srmklive\PayPal\Services\PayPal as PayPalClient;
use UnexpectedValueException;

class PayPalGatewayAdapter implements PaymentGatewayAdapter
{
    public function providerKey(): string
    {
        return 'paypal';
    }

    /**
     * @return array{provider_order_id: string, checkout_payload: array<string, mixed>}
     */
    public function createCheckout(Payment $payment): array
    {
        $provider = $this->makeClient();
        $gateway = PaymentGateway::query()->where('code', 'paypal')->first();
        $supportedCurrencies = array_map('strtoupper', $gateway?->config['supported_currencies'] ?? ['USD', 'EUR', 'GBP']);

        $originalCurrency = strtoupper((string) ($payment->currency ?: 'USD'));
        $originalAmount = (float) $payment->amount;
        $currency = $originalCurrency;
        $amount = $originalAmount;

        if (! in_array($currency, $supportedCurrencies, true)) {
            $currency = $supportedCurrencies[0] ?? 'USD';
            $amount = max(0.01, convert_currency($originalAmount, $originalCurrency, $currency));
        }

        $amountValue = number_format($amount, 2, '.', '');

        $returnUrl = url("/api/v1/payments/{$payment->id}?status=success");
        $cancelUrl = url("/api/v1/payments/{$payment->id}?status=cancelled");

        $order = $provider->createOrder([
            'intent' => 'CAPTURE',
            'application_context' => [
                'return_url' => $returnUrl,
                'cancel_url' => $cancelUrl,
            ],
            'purchase_units' => [[
                'reference_id' => payment_reference_id('pay', $payment->id),
                'description' => $payment->booking_id !== null
                    ? "Maidora Booking #{$payment->booking_id}"
                    : "Maidora Service Pack Purchase #{$payment->id}",
                'amount' => [
                    'currency_code' => $currency,
                    'value' => $amountValue,
                ],
            ]],
        ]);

        if (! is_array($order)) {
            throw new UnexpectedValueException('PayPal returned an unexpected order response.');
        }

        $approveUrl = '';
        foreach (($order['links'] ?? []) as $link) {
            if (($link['rel'] ?? '') === 'approve') {
                $approveUrl = (string) ($link['href'] ?? '');
                break;
            }
        }

        return [
            'provider_order_id' => (string) ($order['id'] ?? ''),
            'checkout_payload' => [
                'provider' => 'paypal',
                'order_id' => (string) ($order['id'] ?? ''),
                'checkout_url' => $approveUrl,
                'return_url' => $returnUrl,
                'cancel_url' => $cancelUrl,
            ],
        ];
    }

    /**
     * @return array{provider_refund_id: string, response_payload: array<string, mixed>}
     */
    public function refund(Payment $payment, Refund $refund): array
    {
        $provider = $this->makeClient();
        $amountValue = number_format((float) $refund->amount, 2, '.', '');

        $response = $provider->refundCapturedPayment(
            (string) $payment->provider_payment_id,
            "ref_{$refund->id}",
            (float) $amountValue,
            $refund->reason ?? 'Booking refund',
        );

        if (! is_array($response)) {
            throw new UnexpectedValueException('PayPal returned an unexpected refund response.');
        }

        return [
            'provider_refund_id' => (string) ($response['id'] ?? ''),
            'response_payload' => $response,
        ];
    }

    public function verifyWebhookSignature(string $rawPayload, ?string $signature, ?string $secret = null): bool
    {
        // PayPal signs with RSA over transmission headers, not an HMAC secret.
        // A bare signature value can never be verified here; fail closed and
        // route through verifyWebhookRequest() instead.
        return false;
    }

    public function verifyWebhookRequest(string $rawPayload, array $headers, ?string $secret = null): bool
    {
        $webhookId = $this->resolveWebhookId($secret);

        if ($webhookId === '') {
            return false;
        }

        try {
            return $this->makeClient()->verifyWebHookLocally($headers, $webhookId, $rawPayload);
        } catch (\Throwable) {
            return false;
        }
    }

    private function resolveWebhookId(?string $secret): string
    {
        $gateway = PaymentGateway::query()->where('code', 'paypal')->first();

        $webhookId = $gateway?->credential('webhook_id')
            ?? config('services.paypal.webhook_id');

        if (is_string($webhookId) && trim($webhookId) !== '') {
            return trim($webhookId);
        }

        return is_string($secret) ? trim($secret) : '';
    }

    private function makeClient(): PayPalClient
    {
        $gateway = PaymentGateway::query()->where('code', 'paypal')->first();
        $mode = ($gateway === null || $gateway->is_test_mode) ? 'sandbox' : 'live';
        $clientId = (string) ($gateway?->credential('client_id') ?? config("paypal.{$mode}.client_id", ''));
        $clientSecret = (string) ($gateway?->credential('client_secret') ?? config("paypal.{$mode}.client_secret", ''));
        $appId = (string) ($gateway?->credential('app_id') ?? config("paypal.{$mode}.app_id", ''));

        // Pass credentials directly to the constructor. The SDK's empty
        // constructor falls back to config('paypal'), which its service
        // provider seeds with empty client_id/client_secret and would throw
        // "client_id missing" before the DB credentials are applied.
        $provider = new PayPalClient([
            'mode' => $mode,
            $mode => [
                'client_id' => $clientId,
                'client_secret' => $clientSecret,
                'app_id' => $appId,
            ],
            'payment_action' => 'Sale',
            'currency' => 'USD',
            'notify_url' => url('/api/v1/webhooks/payments/paypal'),
            'locale' => 'en_US',
            'validate_ssl' => true,
        ]);
        $provider->getAccessToken();

        return $provider;
    }
}
