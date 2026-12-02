<?php

namespace App\Domain\Compensation\Actions;

use App\Domain\Booking\Models\Booking;
use App\Domain\Compensation\Models\WorkerEarningEntry;
use App\Domain\Compensation\Services\CompensationPlanResolver;
use App\Domain\Worker\Models\WorkerProfile;
use App\Enums\CompensationModel;
use App\Enums\LedgerDirection;
use App\Enums\WorkerEarningSourceType;
use App\Enums\WorkerEarningStatus;

class CalculateBookingEarningAction
{
    public function __construct(
        private readonly CompensationPlanResolver $planResolver,
        private readonly CreateWorkerEarningEntryAction $createEntry,
    ) {}

    public function execute(Booking $booking, WorkerProfile $worker): ?WorkerEarningEntry
    {
        $booking->loadMissing('execution');
        $earnedAt = $booking->execution?->finish_at
            ?? $booking->scheduled_end_at
            ?? $booking->scheduled_start_at
            ?? now();
        $plan = $this->planResolver->resolveForWorker($worker, $earnedAt);

        if ($plan === null) {
            return null;
        }

        // Prevent double-pay: hourly and per_shift plans are paid via shift attendance, not per booking.
        if (! in_array($plan->pay_model, [CompensationModel::PerBooking, CompensationModel::Hybrid], true)) {
            return null;
        }

        $bookingTotalMinor = (int) round(((float) $booking->total_amount) * 100, 0, PHP_ROUND_HALF_UP);

        $percentAmount = (int) round(
            ($bookingTotalMinor * $plan->per_booking_percent_bps) / 10000,
            0,
            PHP_ROUND_HALF_UP
        );
        $amountMinor = $plan->per_booking_flat_minor + $percentAmount;

        if ($amountMinor <= 0) {
            return null;
        }

        return $this->createEntry->execute(
            workerProfileId: $worker->id,
            sourceType: WorkerEarningSourceType::Booking,
            sourceId: $booking->id,
            direction: LedgerDirection::Credit,
            amountMinor: $amountMinor,
            currency: $plan->currency,
            idempotencyKey: "booking:{$booking->id}:worker:{$worker->id}",
            policySnapshot: [
                'plan_id' => $plan->id,
                'plan_code' => $plan->code,
                'pay_model' => $plan->pay_model->value,
                'per_booking_flat_minor' => $plan->per_booking_flat_minor,
                'per_booking_percent_bps' => $plan->per_booking_percent_bps,
                'booking_total_minor' => $bookingTotalMinor,
            ],
            bookingId: $booking->id,
            compensationPlanId: $plan->id,
            status: WorkerEarningStatus::Available,
            notes: "Booking {$booking->booking_number} ({$plan->pay_model->value})",
            earnedAt: $earnedAt,
        );
    }
}
