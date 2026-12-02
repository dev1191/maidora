<?php

namespace App\Domain\Compensation\Services;

use App\Domain\Compensation\Models\WorkerCompensationPlan;
use App\Domain\Compensation\Models\WorkerCompensationPlanAssignment;
use App\Domain\Worker\Models\WorkerProfile;
use Carbon\CarbonInterface;

class CompensationPlanResolver
{
    public function resolveForWorker(WorkerProfile $worker, ?CarbonInterface $at = null): ?WorkerCompensationPlan
    {
        $date = ($at ?? now())->toDateString();

        $assignment = WorkerCompensationPlanAssignment::query()
            ->with('plan')
            ->where('worker_profile_id', $worker->id)
            ->whereDate('effective_from', '<=', $date)
            ->where(function ($query) use ($date): void {
                $query->whereNull('effective_to')
                    ->orWhereDate('effective_to', '>=', $date);
            })
            ->whereHas('plan', fn ($query) => $query->where('active', true))
            ->orderByDesc('effective_from')
            ->first();

        return $assignment?->plan;
    }
}
