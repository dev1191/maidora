<?php

namespace App\Domain\Payment\Actions;

use App\Domain\Payment\Models\Payment;
use App\Domain\Payment\Models\PaymentGateway;
use App\Enums\PaymentStatus;
use Illuminate\Validation\ValidationException;
use Razorpay\Api\Api as RazorpayApi;
use Razorpay\Api\Payment as RazorpayPayment;
use Razorpay\Api\PaymentLink;
use Srmklive\PayPal\Services\PayPal as PayPalClient;
use Stripe\StripeClient;

class VerifyAndCapturePaymentAction
{
    public function __construct(
        private readonly CapturePaymentAction $capturePayment,
    ) {}

    public function execute(Payment $payment): Payment
    {
        if ($payment->status === PaymentStatus::Paid) {
            return $payment;
        }

        if ($payment->provider === 'cash' || $payment->provider === null || $payment->provider === '') {
            return $this->capturePayment->execute(
                $payment,
                metadata: ['source' => 'admin_manual_capture'],
            );
        }

        return match ($payment->provider) {
            'razorpay' => $this->verifyRazorpay($payment),
            'stripe' => $this->verifyStripe($payment),
            'paypal' => $this->verifyPayPal($payment),
            default => throw ValidationException::withMessages([
                'payment' => ["Unsupported payment provider: {$payment->provider}."],
            ]),
        };
    }

    private function verifyRazorpay(Payment $payment): Payment
    {
        $gateway = PaymentGateway::query()->where('code', 'razorpay')->first();
        $keyId = (string) ($gateway?->credential('key_id') ?? config('services.razorpay.key', ''));
        $keySecret = (string) ($gateway?->credential('key_secret') ?? config('services.razorpay.secret', ''));

        if ($keyId === '' || $keySecret === '') {
            throw ValidationException::withMessages([
                'payment' => ['Razorpay credentials are not configured.'],
            ]);
        }

        $providerOrderId = (string) ($payment->attempts()->latest('id')->value('provider_order_id') ?? '');
        $providerPaymentId = (string) ($payment->provider_payment_id ?? '');

        $api = new RazorpayApi($keyId, $keySecret);

        if (str_starts_with($providerOrderId, 'plink_')) {
            $link = (new PaymentLink)->fetch($providerOrderId);

            if (($link['status'] ?? null) !== 'paid') {
                throw ValidationException::withMessages([
                    'payment' => ['Razorpay payment link status is '.($link['status'] ?? 'unknown').', not paid.'],
                ]);
            }

            $firstPayment = $link['payments'][0] ?? null;
            $providerPaymentId = ($firstPayment !== null && isset($firstPayment['payment_id']))
                ? (string) $firstPayment['payment_id']
                : $providerPaymentId;
        }

        if ($providerPaymentId === '') {
            throw ValidationException::withMessages([
                'payment' => ['No Razorpay payment ID found to verify.'],
            ]);
        }

        $rp = (new RazorpayPayment)->fetch($providerPaymentId);

        if (($rp['status'] ?? null) !== 'captured') {
            throw ValidationException::withMessages([
                'payment' => ['Razorpay payment status is '.($rp['status'] ?? 'unknown').', not captured.'],
            ]);
        }

        $gross = isset($rp['amount']) ? ((float) $rp['amount']) / 100 : null;
        $net = $gross !== null ? $gross - (((float) ($rp['fee'] ?? 0)) / 100) : null;
        $dbAmount = (float) $payment->amount;

        // Customer fee bearer adds Razorpay's fee on top of the order amount.
        $expectedAmount = ($gross !== null && $net !== null && abs($gross - $dbAmount) > 0.01 && abs($net - $dbAmount) <= 0.01)
            ? $net
            : $gross;

        return $this->capturePayment->execute(
            $payment,
            providerPaymentId: $providerPaymentId,
            metadata: ['source' => 'admin_manual_verified_razorpay'],
            expectedAmount: $expectedAmount,
            expectedCurrency: isset($rp['currency']) ? strtoupper((string) $rp['currency']) : null,
        );
    }

    private function verifyStripe(Payment $payment): Payment
    {
        $gateway = PaymentGateway::query()->where('code', 'stripe')->first();
        $secretKey = (string) ($gateway?->credential('secret_key') ?? config('services.stripe.secret', ''));

        if ($secretKey === '') {
            throw ValidationException::withMessages([
                'payment' => ['Stripe credentials are not configured.'],
            ]);
        }

        $sessionId = (string) ($payment->attempts()->latest('id')->value('provider_order_id') ?? '');
        if ($sessionId === '') {
            throw ValidationException::withMessages([
                'payment' => ['No Stripe session ID found to verify.'],
            ]);
        }

        $client = new StripeClient($secretKey);
        $session = $client->checkout->sessions->retrieve($sessionId);

        if (($session->payment_status ?? null) !== 'paid') {
            throw ValidationException::withMessages([
                'payment' => ['Stripe session payment_status is '.($session->payment_status ?? 'unknown').', not paid.'],
            ]);
        }

        $expectedAmount = isset($session->amount_total) ? ((float) $session->amount_total) / 100 : null;
        $expectedCurrency = isset($session->currency) ? strtoupper((string) $session->currency) : null;

        return $this->capturePayment->execute(
            $payment,
            providerPaymentId: is_string($session->payment_intent ?? null) ? $session->payment_intent : null,
            metadata: ['source' => 'admin_manual_verified_stripe'],
            expectedAmount: $expectedAmount,
            expectedCurrency: $expectedCurrency,
        );
    }

    private function verifyPayPal(Payment $payment): Payment
    {
        $gateway = PaymentGateway::query()->where('code', 'paypal')->first();
        $clientId = (string) ($gateway?->credential('client_id') ?? config('services.paypal.client_id', ''));
        $clientSecret = (string) ($gateway?->credential('client_secret') ?? config('services.paypal.secret', ''));

        if ($clientId === '' || $clientSecret === '') {
            throw ValidationException::withMessages([
                'payment' => ['PayPal credentials are not configured.'],
            ]);
        }

        $orderId = (string) ($payment->attempts()->latest('id')->value('provider_order_id') ?? '');
        if ($orderId === '') {
            throw ValidationException::withMessages([
                'payment' => ['No PayPal order ID found to verify.'],
            ]);
        }

        $mode = ($gateway->is_test_mode ?? true) ? 'sandbox' : 'live';
        $provider = new PayPalClient;
        $provider->setApiCredentials([
            'mode' => $mode,
            $mode => [
                'client_id' => $clientId,
                'client_secret' => $clientSecret,
                'app_id' => '',
            ],
            'payment_action' => 'Sale',
            'currency' => strtoupper((string) ($payment->currency ?: 'USD')),
            'notify_url' => '',
            'locale' => 'en_US',
            'validate_ssl' => true,
        ]);
        $provider->getAccessToken();

        $order = $provider->showOrderDetails($orderId);

        if (! is_array($order)) {
            throw ValidationException::withMessages([
                'payment' => ['PayPal order status is unknown, not COMPLETED.'],
            ]);
        }
        if (($order['status'] ?? null) !== 'COMPLETED') {
            throw ValidationException::withMessages([
                'payment' => ['PayPal order status is '.(($order['status'] ?? null) ?? 'unknown').', not COMPLETED.'],
            ]);
        }

        $capture = $order['purchase_units'][0]['payments']['captures'][0] ?? null;
        $expectedAmount = is_array($capture) && isset($capture['amount']['value'])
            ? (float) $capture['amount']['value']
            : null;
        $expectedCurrency = is_array($capture) && isset($capture['amount']['currency_code'])
            ? strtoupper((string) $capture['amount']['currency_code'])
            : null;

        return $this->capturePayment->execute(
            $payment,
            providerPaymentId: is_array($capture) ? ($capture['id'] ?? null) : null,
            metadata: ['source' => 'admin_manual_verified_paypal'],
            expectedAmount: $expectedAmount,
            expectedCurrency: $expectedCurrency,
        );
    }
}
