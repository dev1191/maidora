<?php

namespace App\Domain\Payment\Jobs;

use App\Domain\Payment\Actions\CapturePaymentAction;
use App\Domain\Payment\Models\Payment;
use App\Domain\Payment\Models\WebhookEvent;
use App\Enums\PaymentStatus;
use App\Enums\WebhookEventStatus;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
use Illuminate\Support\Facades\DB;

class ReconcilePaymentJob implements ShouldQueue
{
    use Queueable;

    public int $tries = 3;

    /** @var array<int, int> */
    public array $backoff = [10, 60, 300];

    public function __construct(
        public readonly int $webhookEventId,
    ) {
        $this->onQueue('payments');
    }

    public function handle(CapturePaymentAction $capturePayment): void
    {
        DB::transaction(function () use ($capturePayment): void {
            /** @var WebhookEvent|null $event */
            $event = WebhookEvent::query()
                ->whereKey($this->webhookEventId)
                ->lockForUpdate()
                ->first();

            if ($event === null || $event->status === WebhookEventStatus::Processed) {
                return;
            }

            if (! $event->signature_valid) {
                $event->update([
                    'status' => WebhookEventStatus::Failed,
                    'error_message' => 'Invalid webhook signature.',
                ]);

                return;
            }

            $payload = $event->payload;
            $paymentReference = $this->extractPaymentReference($payload, $event->provider);
            $providerPaymentId = $this->extractProviderPaymentId($payload, $event->provider);
            $providerOrderId = $this->extractProviderOrderId($payload, $event->provider);
            $paymentId = $this->extractPaymentId($payload, $event->provider);

            if ($paymentReference === null && $providerPaymentId === null && $providerOrderId === null && $paymentId === null) {
                $event->update([
                    'status' => WebhookEventStatus::Ignored,
                    'processed_at' => now(),
                    'error_message' => 'No payment identifier found in webhook payload.',
                ]);

                return;
            }

            // Matching precedence: explicit reference, then provider order ID
            // bound to a payment attempt, then internal payment ID from
            // provider metadata, then provider payment ID. Order-first matters
            // because real payloads carry a capture ID that is not yet stored
            // on the payment before capture.
            /** @var Payment|null $payment */
            $payment = Payment::query()
                ->when($paymentReference !== null, fn ($q) => $q->where('payment_reference', $paymentReference))
                ->when(
                    $paymentReference === null && $providerOrderId !== null,
                    fn ($q) => $q->whereHas('attempts', fn ($a) => $a->where('provider_order_id', $providerOrderId)),
                )
                ->when(
                    $paymentReference === null && $providerOrderId === null && $paymentId !== null,
                    fn ($q) => $q->whereKey($paymentId),
                )
                ->when(
                    $paymentReference === null && $providerOrderId === null && $paymentId === null && $providerPaymentId !== null,
                    fn ($q) => $q->where('provider_payment_id', $providerPaymentId),
                )
                ->first();

            // When an order ID is present it must also bind to this payment's
            // attempt, so a stray provider_payment_id cannot capture another
            // customer's payment.
            if ($payment !== null && $providerOrderId !== null) {
                $bound = $payment->attempts()
                    ->where('provider_order_id', $providerOrderId)
                    ->exists();

                if (! $bound) {
                    $payment = null;
                }
            }

            if ($payment === null) {
                $event->update([
                    'status' => WebhookEventStatus::Ignored,
                    'processed_at' => now(),
                    'error_message' => 'Matching payment not found.',
                ]);

                return;
            }

            if (in_array($event->event_type, ['payment.captured', 'payment_intent.succeeded', 'PAYMENT.CAPTURE.COMPLETED', 'PAYMENT.SALE.COMPLETED', 'CHECKOUT.ORDER.APPROVED'], true)) {
                $capturePayment->execute(
                    payment: $payment,
                    providerPaymentId: is_string($providerPaymentId) ? $providerPaymentId : null,
                    metadata: ['webhook_event_id' => $event->id],
                    expectedAmount: $this->extractExpectedAmount($payload, (float) $payment->amount),
                    expectedCurrency: $this->extractExpectedCurrency($payload),
                );
            } elseif (in_array($event->event_type, ['payment.failed', 'payment_intent.payment_failed', 'PAYMENT.CAPTURE.DENIED', 'PAYMENT.CAPTURE.DECLINED'], true)) {
                if ($payment->status !== PaymentStatus::Paid) {
                    $payment->update([
                        'status' => PaymentStatus::Failed,
                        'failed_at' => now(),
                    ]);
                }
            }

            $event->update([
                'status' => WebhookEventStatus::Processed,
                'processed_at' => now(),
            ]);
        });
    }

    /**
     * @param  array<string, mixed>  $payload
     */
    private function extractPaymentReference(array $payload, string $provider): ?string
    {
        $reference = $payload['payment_reference'] ?? null;

        return is_string($reference) && $reference !== '' ? $reference : null;
    }

    /**
     * @param  array<string, mixed>  $payload
     */
    private function extractProviderPaymentId(array $payload, string $provider): ?string
    {
        $candidates = [
            $payload['provider_payment_id'] ?? null,
            $payload['payload']['payment']['entity']['id'] ?? null,
            $payload['data']['object']['payment_intent'] ?? null,
            $provider === 'paypal'
                ? ($payload['resource']['purchase_units'][0]['payments']['captures'][0]['id'] ?? null)
                : null,
        ];

        foreach ($candidates as $candidate) {
            if (is_string($candidate) && $candidate !== '') {
                return $candidate;
            }
        }

        return null;
    }

    /**
     * @param  array<string, mixed>  $payload
     */
    private function extractProviderOrderId(array $payload, string $provider): ?string
    {
        $candidates = [
            $payload['provider_order_id'] ?? null,
            $payload['payload']['order']['entity']['id'] ?? null,
            $payload['data']['object']['id'] ?? null,
            $provider === 'paypal' ? ($payload['resource']['supplementary_data']['related_ids']['order_id'] ?? null) : null,
        ];

        foreach ($candidates as $candidate) {
            if (is_string($candidate) && $candidate !== '') {
                return $candidate;
            }
        }

        return null;
    }

    /**
     * Internal payment ID from provider metadata (Stripe session metadata,
     * PayPal purchase-unit reference_id built by our checkout adapters).
     *
     * @param  array<string, mixed>  $payload
     */
    private function extractPaymentId(array $payload, string $provider): ?int
    {
        $candidates = [
            $payload['data']['object']['metadata']['payment_id'] ?? null,
            $payload['payload']['payment']['entity']['notes']['payment_id'] ?? null,
            $payload['resource']['purchase_units'][0]['reference_id'] ?? null,
        ];

        foreach ($candidates as $candidate) {
            if (is_numeric($candidate)) {
                return (int) $candidate;
            }

            if (is_string($candidate) && preg_match('/^pay_(\d+)$/', $candidate, $matches) === 1) {
                return (int) $matches[1];
            }
        }

        return null;
    }

    /**
     * Extract the provider-reported captured amount (major units) from the
     * webhook payload when present. Supports normalized payloads as well as
     * raw Stripe (amount_total, minor units), Razorpay webhook
     * (payload.payment.entity.amount, minor units), and PayPal
     * (resource.purchase_units…captures…amount.value, major units) shapes.
     *
     * @param  array<string, mixed>  $payload
     */
    private function extractExpectedAmount(array $payload, ?float $dbAmount = null): ?float
    {
        if (isset($payload['amount']) && is_numeric($payload['amount'])) {
            return (float) $payload['amount'];
        }

        $stripeAmountTotal = $payload['data']['object']['amount_total'] ?? null;
        if (is_numeric($stripeAmountTotal)) {
            return ((float) $stripeAmountTotal) / 100;
        }

        $razorpayAmount = $payload['payload']['payment']['entity']['amount'] ?? null;
        if (is_numeric($razorpayAmount)) {
            $gross = ((float) $razorpayAmount) / 100;
            $fee = ((float) ($payload['payload']['payment']['entity']['fee'] ?? 0)) / 100;
            $net = $gross - $fee;

            // Customer fee bearer adds Razorpay's fee on top of the order amount.
            return ($dbAmount !== null && abs($gross - $dbAmount) > 0.01 && abs($net - $dbAmount) <= 0.01)
                ? $net
                : $gross;
        }

        $paypalAmount = $payload['resource']['purchase_units'][0]['payments']['captures'][0]['amount']['value'] ?? null;

        return is_numeric($paypalAmount) ? (float) $paypalAmount : null;
    }

    /**
     * @param  array<string, mixed>  $payload
     */
    private function extractExpectedCurrency(array $payload): ?string
    {
        $currency = $payload['currency']
            ?? $payload['data']['object']['currency']
            ?? $payload['payload']['payment']['entity']['currency']
            ?? $payload['resource']['purchase_units'][0]['payments']['captures'][0]['amount']['currency_code']
            ?? null;

        return is_string($currency) && $currency !== '' ? strtoupper($currency) : null;
    }
}
