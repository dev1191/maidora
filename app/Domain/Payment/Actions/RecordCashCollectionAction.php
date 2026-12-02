<?php

namespace App\Domain\Payment\Actions;

use App\Domain\Booking\Models\Booking;
use App\Domain\Payment\Models\CashCollection;
use App\Domain\Payment\Models\Payment;
use App\Domain\Worker\Models\WorkerProfile;
use App\Enums\LedgerDirection;
use App\Enums\PaymentMethod;
use App\Enums\PaymentStatus;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class RecordCashCollectionAction
{
    public function __construct(
        private readonly AppendLedgerEntryAction $appendLedger,
    ) {}

    public function execute(
        Booking $booking,
        WorkerProfile $worker,
        float $collectedAmount,
        ?Payment $payment = null,
        ?string $notes = null,
    ): CashCollection {
        return DB::transaction(function () use (
            $booking,
            $worker,
            $collectedAmount,
            $payment,
            $notes,
        ): CashCollection {
            if ($payment === null) {
                $payment = Payment::query()->create([
                    'booking_id' => $booking->id,
                    'customer_id' => $booking->customer_id,
                    'payment_reference' => 'CASH-'.now()->format('Ymd').'-'.Str::upper(Str::random(8)),
                    'payment_method' => PaymentMethod::Cash,
                    'provider' => 'cash',
                    'amount' => number_format($collectedAmount, 2, '.', ''),
                    'refunded_amount' => '0.00',
                    'currency' => $booking->currency,
                    'status' => PaymentStatus::Paid,
                    'paid_at' => now(),
                ]);
            } else {
                $payment = Payment::query()->whereKey($payment->id)->lockForUpdate()->firstOrFail();
                $payment->update([
                    'status' => PaymentStatus::Paid,
                    'paid_at' => $payment->paid_at ?? now(),
                ]);
            }

            /** @var CashCollection $collection */
            $collection = CashCollection::query()->updateOrCreate(
                ['payment_id' => $payment->id],
                [
                    'booking_id' => $booking->id,
                    'worker_id' => $worker->id,
                    'collected_amount' => number_format($collectedAmount, 2, '.', ''),
                    'currency' => $payment->currency,
                    'status' => 'collected',
                    'collected_at' => now(),
                    'notes' => $notes,
                ],
            );

            $this->appendLedger->execute(
                accountCode: 'worker_cash_clearing',
                direction: LedgerDirection::Debit,
                amount: $collectedAmount,
                currency: $payment->currency,
                description: "Cash collected for {$booking->booking_number}",
                bookingId: $booking->id,
                paymentId: $payment->id,
                idempotencyKey: "ledger-cash-{$payment->id}",
            );

            return $collection;
        });
    }
}
