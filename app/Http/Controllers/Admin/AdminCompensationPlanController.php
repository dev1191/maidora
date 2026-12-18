<?php

namespace App\Http\Controllers\Admin;

use App\Domain\Compensation\Actions\AssignCompensationPlanAction;
use App\Domain\Compensation\Models\WorkerCompensationPlan;
use App\Domain\Compensation\Models\WorkerCompensationPlanAssignment;
use App\Domain\Worker\Models\WorkerProfile;
use App\Enums\CompensationModel;
use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Gate;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class AdminCompensationPlanController extends Controller
{
    public function index(): Response
    {
        Gate::authorize('compensation.manage');

        $plans = WorkerCompensationPlan::query()
            ->withCount('assignments')
            ->latest('id')
            ->get()
            ->map(fn (WorkerCompensationPlan $plan): array => [
                'id' => $plan->id,
                'code' => $plan->code,
                'name' => $plan->name,
                'pay_model' => $plan->pay_model->value,
                'currency' => $plan->currency,
                'hourly_rate_minor' => $plan->hourly_rate_minor,
                'per_booking_flat_minor' => $plan->per_booking_flat_minor,
                'per_booking_percent_bps' => $plan->per_booking_percent_bps,
                'per_shift_flat_minor' => $plan->per_shift_flat_minor,
                'active' => $plan->active,
                'assignments_count' => $plan->assignments_count,
            ]);

        $assignments = WorkerCompensationPlanAssignment::query()
            ->with(['worker:id,display_name,worker_code', 'plan:id,code,name,pay_model'])
            ->latest('effective_from')
            ->limit(40)
            ->get()
            ->map(fn (WorkerCompensationPlanAssignment $assignment): array => [
                'id' => $assignment->id,
                'worker_profile_id' => $assignment->worker_profile_id,
                'compensation_plan_id' => $assignment->compensation_plan_id,
                'worker_name' => $assignment->worker->display_name ?? 'Worker',
                'worker_code' => $assignment->worker?->worker_code,
                'plan_name' => $assignment->plan?->name,
                'plan_code' => $assignment->plan?->code,
                'pay_model' => $assignment->plan?->pay_model->value,
                'effective_from' => $assignment->effective_from->toDateString(),
                'effective_to' => $assignment->effective_to?->toDateString(),
                'notes' => $assignment->notes,
            ]);

        $workers = WorkerProfile::query()
            ->orderBy('display_name')
            ->get(['id', 'display_name', 'worker_code']);

        return Inertia::render('admin/compensation-plans/index', [
            'plans' => $plans,
            'assignments' => $assignments,
            'workers' => $workers,
            'payModels' => array_map(fn (CompensationModel $model): string => $model->value, CompensationModel::cases()),
        ]);
    }

    public function assignments(Request $request): Response
    {
        Gate::authorize('compensation.manage');

        $search = trim((string) $request->query('search', ''));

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
            ->through(fn (WorkerCompensationPlanAssignment $assignment): array => [
                'id' => $assignment->id,
                'worker_profile_id' => $assignment->worker_profile_id,
                'compensation_plan_id' => $assignment->compensation_plan_id,
                'worker_name' => $assignment->worker->display_name ?? 'Worker',
                'worker_code' => $assignment->worker?->worker_code,
                'plan_name' => $assignment->plan?->name,
                'plan_code' => $assignment->plan?->code,
                'pay_model' => $assignment->plan?->pay_model->value,
                'effective_from' => $assignment->effective_from->toDateString(),
                'effective_to' => $assignment->effective_to?->toDateString(),
                'notes' => $assignment->notes,
            ]);

        $workers = WorkerProfile::query()
            ->orderBy('display_name')
            ->limit(20)
            ->get(['id', 'display_name', 'worker_code']);

        $plans = WorkerCompensationPlan::query()
            ->where('active', true)
            ->orderBy('name')
            ->get(['id', 'code', 'name', 'pay_model']);

        return Inertia::render('admin/compensation-plans/assignments/index', [
            'assignments' => $assignments,
            'workers' => $workers,
            'plans' => $plans,
            'filters' => [
                'search' => $search,
            ],
        ]);
    }

    public function searchWorkers(Request $request): JsonResponse
    {
        Gate::authorize('compensation.manage');

        $search = trim((string) $request->query('search', ''));

        $workers = WorkerProfile::query()
            ->when($search !== '', function ($query) use ($search): void {
                $query->where(function ($sub) use ($search): void {
                    $sub->where('display_name', 'like', "%{$search}%")
                        ->orWhere('worker_code', 'like', "%{$search}%");
                });
            })
            ->orderBy('display_name')
            ->limit(20)
            ->get(['id', 'display_name', 'worker_code']);

        return response()->json(['workers' => $workers]);
    }

    public function store(Request $request): RedirectResponse
    {
        Gate::authorize('compensation.manage');

        $validated = $request->validate([
            'code' => ['required', 'string', 'max:60', 'unique:worker_compensation_plans,code'],
            'name' => ['required', 'string', 'max:120'],
            'pay_model' => ['required', Rule::enum(CompensationModel::class)],
            'currency' => ['required', 'string', 'size:3'],
            'hourly_rate_minor' => ['required', 'integer', 'min:0'],
            'per_booking_flat_minor' => ['required', 'integer', 'min:0'],
            'per_booking_percent_bps' => ['required', 'integer', 'min:0', 'max:10000'],
            'per_shift_flat_minor' => ['required', 'integer', 'min:0'],
        ]);

        WorkerCompensationPlan::query()->create([
            ...$validated,
            'currency' => strtoupper($validated['currency']),
            'active' => true,
        ]);

        return back()->with('success', 'Compensation plan created.');
    }

    public function assign(Request $request, AssignCompensationPlanAction $action): RedirectResponse
    {
        Gate::authorize('compensation.manage');

        $validated = $request->validate([
            'worker_profile_id' => ['required', 'exists:worker_profiles,id'],
            'compensation_plan_id' => ['required', 'exists:worker_compensation_plans,id'],
            'effective_from' => ['required', 'date'],
            'effective_to' => ['nullable', 'date', 'after_or_equal:effective_from'],
            'notes' => ['nullable', 'string', 'max:255'],
        ]);

        /** @var User $actor */
        $actor = $request->user();
        $worker = WorkerProfile::query()->findOrFail((int) $validated['worker_profile_id']);
        $plan = WorkerCompensationPlan::query()->findOrFail((int) $validated['compensation_plan_id']);

        $action->execute(
            worker: $worker,
            plan: $plan,
            effectiveFrom: Carbon::parse($validated['effective_from']),
            effectiveTo: isset($validated['effective_to']) ? Carbon::parse($validated['effective_to']) : null,
            assignedBy: $actor,
            notes: $validated['notes'] ?? null,
        );

        return back()->with('success', 'Compensation plan assigned to worker.');
    }

    public function update(Request $request, WorkerCompensationPlan $plan): RedirectResponse
    {
        Gate::authorize('compensation.manage');

        $validated = $request->validate([
            'code' => ['required', 'string', 'max:60', 'unique:worker_compensation_plans,code,'.$plan->id],
            'name' => ['required', 'string', 'max:120'],
            'pay_model' => ['required', Rule::enum(CompensationModel::class)],
            'currency' => ['required', 'string', 'size:3'],
            'hourly_rate_minor' => ['required', 'integer', 'min:0'],
            'per_booking_flat_minor' => ['required', 'integer', 'min:0'],
            'per_booking_percent_bps' => ['required', 'integer', 'min:0', 'max:10000'],
            'per_shift_flat_minor' => ['required', 'integer', 'min:0'],
            'active' => ['sometimes', 'boolean'],
        ]);

        $plan->update([
            ...$validated,
            'currency' => strtoupper($validated['currency']),
            'active' => (bool) ($validated['active'] ?? true),
        ]);

        return back()->with('success', "Compensation plan [{$plan->name}] updated.");
    }

    public function updateAssignment(Request $request, WorkerCompensationPlanAssignment $assignment): RedirectResponse
    {
        Gate::authorize('compensation.manage');

        $validated = $request->validate([
            'worker_profile_id' => ['required', 'exists:worker_profiles,id'],
            'compensation_plan_id' => ['required', 'exists:worker_compensation_plans,id'],
            'effective_from' => ['required', 'date'],
            'effective_to' => ['nullable', 'date', 'after_or_equal:effective_from'],
            'notes' => ['nullable', 'string', 'max:255'],
        ]);

        $assignment->update([
            'worker_profile_id' => (int) $validated['worker_profile_id'],
            'compensation_plan_id' => (int) $validated['compensation_plan_id'],
            'effective_from' => Carbon::parse($validated['effective_from'])->toDateString(),
            'effective_to' => isset($validated['effective_to']) ? Carbon::parse($validated['effective_to'])->toDateString() : null,
            'notes' => $validated['notes'] ?? null,
        ]);

        return back()->with('success', 'Worker compensation assignment updated.');
    }
}
