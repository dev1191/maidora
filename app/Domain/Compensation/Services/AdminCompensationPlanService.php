<?php

declare(strict_types=1);

namespace App\Domain\Compensation\Services;

use App\Domain\Compensation\Models\WorkerCompensationPlan;
use App\Domain\Compensation\Models\WorkerCompensationPlanAssignment;
use App\Domain\Worker\Models\WorkerProfile;
use App\Enums\CompensationModel;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Support\Carbon;

class AdminCompensationPlanService
{
    /**
     * @return array<string, mixed>
     */
    public function indexData(): array
    {
        $plans = WorkerCompensationPlan::query()
            ->withCount('assignments')
            ->latest('id')
            ->get()
            ->map(fn (WorkerCompensationPlan $plan): array => [
                'id' => $plan->id,
                'code' => $plan->code,
                'name' => $plan->name,
                'description' => $plan->description,
                'pay_model' => $plan->pay_model->value,
                'currency' => $plan->currency,
                'hourly_rate_minor' => $plan->hourly_rate_minor,
                'per_booking_flat_minor' => $plan->per_booking_flat_minor,
                'per_booking_percent_bps' => $plan->per_booking_percent_bps,
                'per_shift_flat_minor' => $plan->per_shift_flat_minor,
                'active' => $plan->active,
                'tier_rank' => $plan->tier_rank,
                'min_bookings_30d' => $plan->min_bookings_30d,
                'min_rating' => $plan->min_rating,
                'assignments_count' => $plan->assignments_count,
            ]);

        $assignments = WorkerCompensationPlanAssignment::query()
            ->with(['worker:id,display_name,worker_code', 'plan:id,code,name,pay_model'])
            ->latest('effective_from')
            ->limit(40)
            ->get()
            ->map(fn (WorkerCompensationPlanAssignment $assignment): array => $this->formatAssignment($assignment));

        $workers = WorkerProfile::query()
            ->orderBy('display_name')
            ->get(['id', 'display_name', 'worker_code']);

        return [
            'plans' => $plans,
            'assignments' => $assignments,
            'workers' => $workers,
            'payModels' => array_map(fn (CompensationModel $model): string => $model->value, CompensationModel::cases()),
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public function assignmentsData(string $search): array
    {
        $assignments = WorkerCompensationPlanAssignment::query()
            ->with(['worker:id,display_name,worker_code', 'plan:id,code,name,pay_model'])
            ->when($search !== '', function ($query) use ($search): void {
                $query->where(function ($sub) use ($search): void {
                    $sub->whereHas('worker', function ($w) use ($search): void {
                        $w->where('display_name', 'like', "%{$search}%")
                            ->orWhere('worker_code', 'like', "%{$search}%");
                    })->orWhereHas('plan', function ($p) use ($search): void {
                        $p->where('name', 'like', "%{$search}%")
                            ->orWhere('code', 'like', "%{$search}%");
                    });
                });
            })
            ->latest('effective_from')
            ->paginate(20)
            ->withQueryString()
            ->through(fn (WorkerCompensationPlanAssignment $assignment): array => $this->formatAssignment($assignment));

        $workers = WorkerProfile::query()
            ->orderBy('display_name')
            ->limit(20)
            ->get(['id', 'display_name', 'worker_code']);

        $plans = WorkerCompensationPlan::query()
            ->where('active', true)
            ->orderBy('name')
            ->get(['id', 'code', 'name', 'pay_model']);

        return [
            'assignments' => $assignments,
            'workers' => $workers,
            'plans' => $plans,
            'filters' => [
                'search' => $search,
            ],
        ];
    }

    /**
     * @return Collection<int, WorkerProfile>
     */
    public function searchWorkers(string $search): Collection
    {
        return WorkerProfile::query()
            ->when($search !== '', function ($query) use ($search): void {
                $query->where(function ($sub) use ($search): void {
                    $sub->where('display_name', 'like', "%{$search}%")
                        ->orWhere('worker_code', 'like', "%{$search}%");
                });
            })
            ->orderBy('display_name')
            ->limit(20)
            ->get(['id', 'display_name', 'worker_code']);
    }

    /**
     * @param  array<string, mixed>  $validated
     */
    public function createPlan(array $validated): WorkerCompensationPlan
    {
        return WorkerCompensationPlan::query()->create([
            ...$validated,
            'currency' => strtoupper((string) $validated['currency']),
            'active' => (bool) ($validated['active'] ?? true),
        ]);
    }

    /**
     * @param  array<string, mixed>  $validated
     */
    public function updatePlan(WorkerCompensationPlan $plan, array $validated): WorkerCompensationPlan
    {
        $plan->update([
            ...$validated,
            'currency' => strtoupper((string) $validated['currency']),
            'active' => (bool) ($validated['active'] ?? true),
        ]);

        return $plan->refresh();
    }

    /**
     * @param  array<string, mixed>  $validated
     */
    public function updateAssignment(WorkerCompensationPlanAssignment $assignment, array $validated): void
    {
        $assignment->update([
            'worker_profile_id' => (int) $validated['worker_profile_id'],
            'compensation_plan_id' => (int) $validated['compensation_plan_id'],
            'effective_from' => Carbon::parse($validated['effective_from'])->toDateString(),
            'effective_to' => isset($validated['effective_to']) ? Carbon::parse($validated['effective_to'])->toDateString() : null,
            'notes' => $validated['notes'] ?? null,
        ]);
    }

    /**
     * @return array<string, mixed>
     */
    private function formatAssignment(WorkerCompensationPlanAssignment $assignment): array
    {
        return [
            'id' => $assignment->id,
            'worker_profile_id' => $assignment->worker_profile_id,
            'compensation_plan_id' => $assignment->compensation_plan_id,
            'worker_name' => $assignment->worker->display_name ?? 'Worker',
            'worker_code' => $assignment->worker?->worker_code,
            'plan_name' => $assignment->plan?->name,
            'plan_code' => $assignment->plan?->code,
            'pay_model' => $assignment->plan?->pay_model->value,
            'effective_from' => format_date($assignment->effective_from),
            'effective_to' => format_date($assignment->effective_to),
            'notes' => $assignment->notes,
        ];
    }
}
