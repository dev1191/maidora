<?php

namespace App\Domain\Payment\Actions;

use App\Domain\Booking\Models\Booking;
use App\Domain\Payment\Models\Payment;
use App\Enums\LedgerDirection;
use App\Enums\PaymentStatus;
use App\Events\DashboardMetricsUpdated;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class CapturePaymentAction
{
    public function __construct(
        private readonly AppendLedgerEntryAction $appendLedger,
    ) {}

    /**
     * Idempotently capture a payment without altering BookingStatus.
     *
     * @param  array<string, mixed>  $metadata
     */
    public function execute(
        Payment $payment,
        ?string $providerPaymentId = null,
        array $metadata = [],
        ?float $expectedAmount = null,
        ?string $expectedCurrency = null,
    ): Payment {
        return DB::transaction(function () use ($payment, $providerPaymentId, $metadata, $expectedAmount, $expectedCurrency): Payment {
            /** @var Payment $locked */
            $locked = Payment::query()
                ->whereKey($payment->id)
                ->lockForUpdate()
                ->firstOrFail();

            if ($locked->status === PaymentStatus::Paid) {
                return $locked;
            }

            if ($expectedAmount !== null && abs((float) $locked->amount - $expectedAmount) > 0.01) {
                throw ValidationException::withMessages([
                    'amount' => 'Captured amount does not match payment amount.',
                ]);
            }

            if ($expectedCurrency !== null && strtoupper($locked->currency) !== strtoupper($expectedCurrency)) {
                throw ValidationException::withMessages([
                    'currency' => 'Captured currency does not match payment currency.',
                ]);
            }

            $locked->update([
                'status' => PaymentStatus::Paid,
                'provider_payment_id' => $providerPaymentId ?? $locked->provider_payment_id,
                'paid_at' => $locked->paid_at ?? now(),
                'failed_at' => null,
                'metadata' => $metadata !== []
                    ? array_merge($locked->metadata ?? [], $metadata)
                    : $locked->metadata,
            ]);

            Booking::query()
                ->whereKey($locked->booking_id)
                ->update([
                    'payment_status' => PaymentStatus::Paid,
                ]);

            event(new DashboardMetricsUpdated);

            $locked->attempts()
                ->latest('attempt_number')
                ->limit(1)
                ->update([
                    'status' => 'succeeded',
                    'provider_payment_id' => $locked->provider_payment_id,
                ]);

            $this->appendLedger->execute(
                accountCode: 'gateway_receivable',
                direction: LedgerDirection::Credit,
                amount: $locked->amount,
                currency: $locked->currency,
                description: "Payment captured ({$locked->payment_reference})",
                bookingId: $locked->booking_id,
                paymentId: $locked->id,
                idempotencyKey: "ledger-capture-{$locked->id}",
            );

            return $locked->fresh();
        });
    }
}
