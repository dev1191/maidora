<?php

namespace App\Domain\Payment\Contracts;

use App\Domain\Payment\Models\Payment;
use App\Domain\Payment\Models\Refund;

interface PaymentGatewayAdapter
{
    public function providerKey(): string;

    /**
     * Initiate a payment checkout order/intent with the provider.
     *
     * @return array{provider_order_id: string, checkout_payload: array<string, mixed>}
     */
    public function createCheckout(Payment $payment): array;

    /**
     * Issue a refund on the original gateway payment.
     *
     * @return array{provider_refund_id: string, response_payload: array<string, mixed>}
     */
    public function refund(Payment $payment, Refund $refund): array;

    /**
     * Verify a webhook signature using the configured gateway secret.
     */
    public function verifyWebhookSignature(string $rawPayload, ?string $signature, ?string $secret = null): bool;

    /**
     * Verify a webhook request using its headers (PayPal transmission headers).
     * Must fail closed when required configuration is missing.
     *
     * @param  array<string, string>  $headers
     */
    public function verifyWebhookRequest(string $rawPayload, array $headers, ?string $secret = null): bool;
}
