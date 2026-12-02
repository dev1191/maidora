<?php

namespace App\Domain\Compensation\Actions;

use App\Domain\Compensation\Models\WorkerCompensationPlan;
use App\Domain\Compensation\Models\WorkerCompensationPlanAssignment;
use App\Domain\Worker\Models\WorkerProfile;
use App\Models\User;
use Carbon\CarbonInterface;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class AssignCompensationPlanAction
{
    public function execute(
        WorkerProfile $worker,
        WorkerCompensationPlan $plan,
        CarbonInterface $effectiveFrom,
        ?CarbonInterface $effectiveTo = null,
        ?User $assignedBy = null,
        ?string $notes = null,
    ): WorkerCompensationPlanAssignment {
        $fromDate = $effectiveFrom->toDateString();
        $toDate = $effectiveTo?->toDateString();

        if ($toDate !== null && $toDate < $fromDate) {
            throw ValidationException::withMessages([
                'effective_to' => 'The effective end date must be on or after the effective start date.',
            ]);
        }

        return DB::transaction(function () use ($worker, $plan, $fromDate, $toDate, $assignedBy, $notes): WorkerCompensationPlanAssignment {
            $overlapExists = WorkerCompensationPlanAssignment::query()
                ->where('worker_profile_id', $worker->id)
                ->lockForUpdate()
                ->where(function ($query) use ($fromDate, $toDate): void {
                    if ($toDate !== null) {
                        $query->whereDate('effective_from', '<=', $toDate);
                    }
                    $query->where(function ($sub) use ($fromDate): void {
                        $sub->whereNull('effective_to')
                            ->orWhereDate('effective_to', '>=', $fromDate);
                    });
                })
                ->exists();

            if ($overlapExists) {
                throw ValidationException::withMessages([
                    'effective_from' => 'Worker already has an overlapping compensation plan assignment for these dates.',
                ]);
            }

            return WorkerCompensationPlanAssignment::query()->create([
                'worker_profile_id' => $worker->id,
                'compensation_plan_id' => $plan->id,
                'effective_from' => $fromDate,
                'effective_to' => $toDate,
                'assigned_by' => $assignedBy?->id,
                'notes' => $notes,
            ]);
        });
    }
}
