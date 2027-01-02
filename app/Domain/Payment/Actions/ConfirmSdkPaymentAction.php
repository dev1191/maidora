<?php

declare(strict_types=1);

namespace App\Domain\Payment\Actions;

use App\Domain\Payment\Models\Payment;
use App\Domain\Payment\Models\PaymentAttempt;
use App\Domain\Payment\Models\PaymentGateway;
use App\Enums\PaymentStatus;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Illuminate\Validation\ValidationException;

class ConfirmSdkPaymentAction
{
    public function __construct(
        private readonly CapturePaymentAction $capturePaymentAction,
    ) {}

    /**
     * Verify a native SDK payment result with the gateway and mark captured when paid.
     *
     * @param  array<string, mixed>  $payload
     * @return array{payment: Payment, status_code: int}
     */
    public function execute(Payment $payment, array $payload): array
    {
        if (in_array($payment->status, [
            PaymentStatus::Paid,
            PaymentStatus::Refunded,
            PaymentStatus::PartiallyRefunded,
        ], true)) {
            return ['payment' => $payment, 'status_code' => 409];
        }

        $attempt = PaymentAttempt::query()
            ->where('id', (int) $payload['attempt_id'])
            ->where('payment_id', $payment->id)
            ->first();

        if ($attempt === null) {
            throw ValidationException::withMessages([
                'attempt_id' => ['Payment attempt does not match this payment.'],
            ]);
        }

        if ($payment->checkout_expires_at !== null && $payment->checkout_expires_at->isPast()) {
            return ['payment' => $payment, 'status_code' => 410];
        }

        $provider = (string) $payload['provider'];
        $gateway = PaymentGateway::query()
            ->where('code', $payment->payment_method)
            ->orWhere('driver', $provider)
            ->first();

        if ($gateway === null) {
            throw ValidationException::withMessages([
                'provider' => ['Payment gateway configuration not found.'],
            ]);
        }

        return match ($provider) {
            'razorpay' => $this->confirmRazorpay($payment, $attempt, $gateway, $payload),
            'stripe' => $this->confirmStripe($payment, $attempt, $gateway, $payload),
            'paypal' => $this->confirmPayPal($payment, $attempt, $gateway, $payload),
            default => throw ValidationException::withMessages([
                'provider' => ["Unsupported SDK provider [{$provider}]."],
            ]),
        };
    }

    /**
     * @param  array<string, mixed>  $payload
     * @return array{payment: Payment, status_code: int}
     */
    private function confirmRazorpay(Payment $payment, PaymentAttempt $attempt, PaymentGateway $gateway, array $payload): array
    {
        $orderId = (string) ($payload['razorpay_order_id'] ?? '');
        $paymentId = (string) ($payload['razorpay_payment_id'] ?? '');
        $signature = (string) ($payload['razorpay_signature'] ?? '');
        $keySecret = (string) $gateway->credential('key_secret', '');

        if ($orderId === '' || $paymentId === '' || $signature === '' || $keySecret === '') {
            throw ValidationException::withMessages([
                'razorpay_signature' => ['Missing Razorpay verification parameters.'],
            ]);
        }

        if ($attempt->provider_order_id && $attempt->provider_order_id !== $orderId) {
            throw ValidationException::withMessages([
                'razorpay_order_id' => ['Order ID does not match this payment attempt.'],
            ]);
        }

        $expected = hash_hmac('sha256', "{$orderId}|{$paymentId}", $keySecret);
        if (! hash_equals($expected, $signature)) {
            throw ValidationException::withMessages([
                'razorpay_signature' => ['Razorpay signature verification failed.'],
            ]);
        }

        $attempt->update([
            'provider_payment_id' => $paymentId,
            'status' => 'paid',
        ]);

        $payment = $this->capturePaymentAction->execute(
            payment: $payment,
            providerPaymentId: $paymentId,
            metadata: ['sdk_confirm' => true, 'razorpay_order_id' => $orderId],
        );

        return ['payment' => $payment->fresh(), 'status_code' => 200];
    }

    /**
     * @param  array<string, mixed>  $payload
     * @return array{payment: Payment, status_code: int}
     */
    private function confirmStripe(Payment $payment, PaymentAttempt $attempt, PaymentGateway $gateway, array $payload): array
    {
        $intentId = (string) ($payload['stripe_payment_intent_id'] ?? '');
        $secretKey = (string) $gateway->credential('secret_key', '');

        if ($intentId === '' || $secretKey === '') {
            throw ValidationException::withMessages([
                'stripe_payment_intent_id' => ['Missing Stripe PaymentIntent verification parameters.'],
            ]);
        }

        $response = Http::withToken($secretKey)
            ->timeout(15)
            ->get("https://api.stripe.com/v1/payment_intents/{$intentId}");

        if (! $response->successful()) {
            Log::warning('Stripe confirm retrieve failed', ['payment_id' => $payment->id, 'intent_id' => $intentId, 'status' => $response->status()]);

            return ['payment' => $payment, 'status_code' => 502];
        }

        $status = (string) ($response->json('status') ?? '');
        if ($status === 'succeeded') {
            $attempt->update(['provider_payment_id' => $intentId, 'status' => 'paid']);
            $payment = $this->capturePaymentAction->execute(
                payment: $payment,
                providerPaymentId: $intentId,
                metadata: ['sdk_confirm' => true],
            );
        } elseif (in_array($status, ['canceled', 'requires_payment_method'], true)) {
            $attempt->update(['status' => 'failed', 'failed_at' => now()]);
            $payment->update([
                'status' => PaymentStatus::Failed,
                'failed_at' => now(),
            ]);
        }

        return ['payment' => $payment->fresh(), 'status_code' => 200];
    }

    /**
     * @param  array<string, mixed>  $payload
     * @return array{payment: Payment, status_code: int}
     */
    private function confirmPayPal(Payment $payment, PaymentAttempt $attempt, PaymentGateway $gateway, array $payload): array
    {
        $orderId = (string) ($payload['paypal_order_id'] ?? '');
        $clientId = (string) $gateway->credential('client_id', '');
        $clientSecret = (string) $gateway->credential('client_secret', '');

        if ($orderId === '' || $clientId === '' || $clientSecret === '') {
            throw ValidationException::withMessages([
                'paypal_order_id' => ['Missing PayPal order verification parameters.'],
            ]);
        }

        $baseUrl = $gateway->is_test_mode ? 'https://api-m.sandbox.paypal.com' : 'https://api-m.paypal.com';

        $tokenRes = Http::asForm()
            ->withBasicAuth($clientId, $clientSecret)
            ->timeout(15)
            ->post("{$baseUrl}/v1/oauth2/token", ['grant_type' => 'client_credentials']);

        if (! $tokenRes->successful()) {
            return ['payment' => $payment, 'status_code' => 502];
        }

        $accessToken = (string) $tokenRes->json('access_token');
        $captureRes = Http::withToken($accessToken)
            ->withHeaders(['Content-Type' => 'application/json'])
            ->timeout(15)
            ->post("{$baseUrl}/v2/checkout/orders/{$orderId}/capture", (object) []);

        if (! $captureRes->successful()) {
            Log::warning('PayPal confirm capture failed', ['payment_id' => $payment->id, 'order_id' => $orderId, 'status' => $captureRes->status()]);

            return ['payment' => $payment, 'status_code' => 502];
        }

        $status = strtoupper((string) ($captureRes->json('status') ?? ''));
        if ($status === 'COMPLETED') {
            $attempt->update(['provider_payment_id' => $orderId, 'status' => 'paid']);
            $payment = $this->capturePaymentAction->execute(
                payment: $payment,
                providerPaymentId: $orderId,
                metadata: ['sdk_confirm' => true],
            );
        }

        return ['payment' => $payment->fresh(), 'status_code' => 200];
    }
}
