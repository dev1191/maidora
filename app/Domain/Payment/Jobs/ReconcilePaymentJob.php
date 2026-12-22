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
            $paymentReference = $payload['payment_reference'] ?? null;
            $providerPaymentId = $payload['provider_payment_id'] ?? null;

            /** @var Payment|null $payment */
            $payment = Payment::query()
                ->when(is_string($paymentReference) && $paymentReference !== '', fn ($q) => $q->where('payment_reference', $paymentReference))
                ->when(
                    ($paymentReference === null || $paymentReference === '') && is_string($providerPaymentId) && $providerPaymentId !== '',
                    fn ($q) => $q->where('provider_payment_id', $providerPaymentId),
                )
                ->first();

            if ($payment === null) {
                $event->update([
                    'status' => WebhookEventStatus::Ignored,
                    'processed_at' => now(),
                    'error_message' => 'Matching payment not found.',
                ]);

                return;
            }

            if (in_array($event->event_type, ['payment.captured', 'payment_intent.succeeded'], true)) {
                $capturePayment->execute(
                    payment: $payment,
                    providerPaymentId: is_string($providerPaymentId) ? $providerPaymentId : null,
                    metadata: ['webhook_event_id' => $event->id],
                    expectedAmount: $this->extractExpectedAmount($payload),
                    expectedCurrency: $this->extractExpectedCurrency($payload),
                );
            } elseif (in_array($event->event_type, ['payment.failed', 'payment_intent.payment_failed'], true)) {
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
     * Extract the provider-reported captured amount (major units) from the
     * webhook payload when present. Supports normalized payloads as well as
     * raw Stripe (amount_total, minor units), Razorpay webhook
     * (payload.payment.entity.amount, minor units), and PayPal
     * (resource.purchase_units…captures…amount.value, major units) shapes.
     *
     * @param  array<string, mixed>  $payload
     */
    private function extractExpectedAmount(array $payload): ?float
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
            return ((float) $razorpayAmount) / 100;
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
