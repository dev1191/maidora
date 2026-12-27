<?php

namespace App\Domain\Payment\Actions;

use App\Domain\Payment\Models\PaymentGateway;
use App\Enums\PaymentMethod;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;

class ResolvePaymentMethodAction
{
    /**
     * Resolve a payment choice (from the `payment` object or legacy `payment_method`)
     * into an internal PaymentMethod enum and an optional gateway code.
     *
     * Docs vocabulary (customer-api.json):
     *   payment.method   = cash | online | pack | credit
     *   payment.gateway  = razorpay | stripe | paypal (only meaningful for online)
     *   payment_method   = cash | razorpay | stripe | paypal (deprecated legacy)
     *
     * @param  array<string, mixed>|null  $payment
     * @return array{paymentMethod: PaymentMethod, gateway: string|null}
     */
    public function execute(?array $payment, ?string $paymentMethod): array
    {
        // Legacy deprecated field takes precedence when provided.
        if (filled($paymentMethod)) {
            $method = PaymentMethod::tryFrom($paymentMethod);
            if ($method === null || ! in_array($method, [PaymentMethod::Cash, PaymentMethod::Razorpay, PaymentMethod::Stripe, PaymentMethod::PayPal], true)) {
                throw ValidationException::withMessages([
                    'payment_method' => ['The selected payment_method is invalid.'],
                ]);
            }

            return [
                'paymentMethod' => $method,
                'gateway' => $method === PaymentMethod::Cash ? null : $method->value,
            ];
        }

        if (! is_array($payment) || ! filled($payment['method'] ?? null)) {
            throw ValidationException::withMessages([
                'payment' => ['The payment field is required.'],
                'payment.method' => ['The payment.method field is required.'],
            ]);
        }

        $method = $payment['method'];
        $gateway = $payment['gateway'] ?? null;

        return match ($method) {
            'cash' => ['paymentMethod' => PaymentMethod::Cash, 'gateway' => null],
            'online' => $this->resolveOnline($gateway),
            'pack' => ['paymentMethod' => PaymentMethod::Pack, 'gateway' => null],
            'credit' => ['paymentMethod' => PaymentMethod::Credit, 'gateway' => null],
            default => throw ValidationException::withMessages([
                'payment.method' => ['The selected payment.method is invalid.'],
            ]),
        };
    }

    /**
     * @return array{paymentMethod: PaymentMethod, gateway: string}
     */
    private function resolveOnline(?string $gateway): array
    {
        if (! filled($gateway)) {
            $default = PaymentGateway::query()
                ->where('is_active', true)
                ->orderBy('sort_order')
                ->orderBy('id')
                ->first();

            if ($default === null) {
                throw ValidationException::withMessages([
                    'payment.gateway' => ['No active payment gateway configured.'],
                ]);
            }

            $gateway = $default->code;
        }

        $method = PaymentMethod::tryFrom($gateway);
        if ($method === null || ! in_array($method, [PaymentMethod::Razorpay, PaymentMethod::Stripe, PaymentMethod::PayPal], true)) {
            throw ValidationException::withMessages([
                'payment.gateway' => ['The selected payment.gateway is invalid.'],
            ]);
        }

        return ['paymentMethod' => $method, 'gateway' => $gateway];
    }

    /**
     * Validation rules for the `payment` object (CustomerPaymentChoice).
     *
     * @return array<string, array<int, mixed>>
     */
    public static function paymentRules(): array
    {
        return [
            'payment' => ['sometimes', 'array'],
            'payment.method' => ['sometimes', Rule::in(['cash', 'online', 'pack', 'credit'])],
            'payment.gateway' => ['sometimes', Rule::in(['razorpay', 'stripe', 'paypal'])],
            'payment.customer_pack_id' => ['sometimes', 'integer', 'exists:customer_packs,id'],
            'payment.use_credit' => ['sometimes', 'boolean'],
        ];
    }

    /**
     * Validation rules for the legacy `payment_method` field.
     *
     * @return array<string, array<int, mixed>>
     */
    public static function legacyPaymentMethodRule(): array
    {
        return [
            'payment_method' => ['sometimes', Rule::in(['cash', 'razorpay', 'stripe', 'paypal'])],
        ];
    }
}
