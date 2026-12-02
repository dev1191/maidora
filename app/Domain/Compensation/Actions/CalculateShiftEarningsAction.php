<?php

namespace App\Domain\Compensation\Actions;

use App\Domain\Compensation\Models\WorkerEarningEntry;
use App\Domain\Compensation\Models\WorkerShift;
use App\Domain\Compensation\Services\CompensationPlanResolver;
use App\Enums\CompensationModel;
use App\Enums\LedgerDirection;
use App\Enums\ShiftStatus;
use App\Enums\WorkerEarningSourceType;
use App\Enums\WorkerEarningStatus;

class CalculateShiftEarningsAction
{
    public function __construct(
        private readonly CompensationPlanResolver $planResolver,
        private readonly CreateWorkerEarningEntryAction $createEntry,
    ) {}

    public function execute(WorkerShift $shift): ?WorkerEarningEntry
    {
        if ($shift->status !== ShiftStatus::Approved) {
            return null;
        }

        $shift->loadMissing(['worker', 'compensationPlan']);
        $plan = $shift->compensationPlan
            ?? $this->planResolver->resolveForWorker($shift->worker, $shift->shift_date);

        if ($plan === null) {
            return null;
        }

        // Prevent double-pay: per_booking plans are paid per completed booking, not via shift attendance.
        if ($plan->pay_model === CompensationModel::PerBooking) {
            return null;
        }

        $hourlyMinor = (int) round(
            ($shift->eligible_minutes * $plan->hourly_rate_minor) / 60,
            0,
            PHP_ROUND_HALF_UP
        );

        $amountMinor = match ($plan->pay_model) {
            CompensationModel::Hourly => $hourlyMinor,
            CompensationModel::PerShift => $plan->per_shift_flat_minor,
            CompensationModel::Hybrid => $plan->per_shift_flat_minor + $hourlyMinor,
            default => 0,
        };

        if ($amountMinor <= 0) {
            return null;
        }

        return $this->createEntry->execute(
            workerProfileId: $shift->worker_profile_id,
            sourceType: WorkerEarningSourceType::Shift,
            sourceId: $shift->id,
            direction: LedgerDirection::Credit,
            amountMinor: $amountMinor,
            currency: $plan->currency,
            idempotencyKey: "shift:{$shift->id}:worker:{$shift->worker_profile_id}",
            policySnapshot: [
                'plan_id' => $plan->id,
                'plan_code' => $plan->code,
                'pay_model' => $plan->pay_model->value,
                'eligible_minutes' => $shift->eligible_minutes,
                'hourly_rate_minor' => $plan->hourly_rate_minor,
                'per_shift_flat_minor' => $plan->per_shift_flat_minor,
            ],
            workerShiftId: $shift->id,
            compensationPlanId: $plan->id,
            status: WorkerEarningStatus::Available,
            notes: "Shift {$shift->shift_date->toDateString()} ({$plan->pay_model->value})",
            earnedAt: $shift->check_out_at ?? $shift->shift_date,
        );
    }
}
