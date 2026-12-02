<?php

namespace App\Domain\Payment\Actions;

use App\Domain\Payment\Models\Payment;
use App\Domain\Payment\Models\Refund;
use App\Enums\PaymentStatus;
use App\Enums\RefundDestination;
use App\Enums\RefundStatus;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class CreateRefundAction
{
    public function execute(
        Payment $payment,
        float $amount,
        RefundDestination $destination,
        string $reason,
        ?User $requestedBy = null,
    ): Refund {
        if ($amount <= 0) {
            throw ValidationException::withMessages([
                'amount' => ['Refund amount must be greater than zero.'],
            ]);
        }

        return DB::transaction(function () use (
            $payment,
            $amount,
            $destination,
            $reason,
            $requestedBy,
        ): Refund {
            /** @var Payment $lockedPayment */
            $lockedPayment = Payment::query()
                ->whereKey($payment->id)
                ->lockForUpdate()
                ->firstOrFail();

            if (! in_array($lockedPayment->status, [
                PaymentStatus::Paid,
                PaymentStatus::PartiallyRefunded,
            ], true)) {
                throw ValidationException::withMessages([
                    'payment_id' => ['Only paid or partially refunded payments can be refunded.'],
                ]);
            }

            $remaining = round((float) $lockedPayment->amount - (float) $lockedPayment->refunded_amount, 2);
            if ($amount > $remaining + 1e-6) {
                throw ValidationException::withMessages([
                    'amount' => ["Refund amount exceeds remaining refundable balance ({$remaining})."],
                ]);
            }

            return Refund::query()->create([
                'payment_id' => $lockedPayment->id,
                'booking_id' => $lockedPayment->booking_id,
                'customer_id' => $lockedPayment->customer_id,
                'refund_reference' => 'RFD-'.now()->format('Ymd').'-'.Str::upper(Str::random(8)),
                'amount' => number_format($amount, 2, '.', ''),
                'currency' => $lockedPayment->currency,
                'destination' => $destination,
                'status' => RefundStatus::Pending,
                'reason' => trim($reason),
                'requested_by' => $requestedBy?->id,
            ]);
        });
    }
}
