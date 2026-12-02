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
}
