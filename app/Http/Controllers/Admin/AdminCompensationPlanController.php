<?php

namespace App\Http\Controllers\Admin;

use App\Domain\Compensation\Actions\AssignCompensationPlanAction;
use App\Domain\Compensation\Models\WorkerCompensationPlan;
use App\Domain\Compensation\Models\WorkerCompensationPlanAssignment;
use App\Domain\Compensation\Services\AdminCompensationPlanService;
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
    public function __construct(
        private readonly AdminCompensationPlanService $planService,
    ) {}

    public function index(): Response
    {
        Gate::authorize('compensation.manage');

        return Inertia::render('admin/compensation-plans/index', $this->planService->indexData());
    }

    public function assignments(Request $request): Response
    {
        Gate::authorize('compensation.manage');

        $search = trim((string) $request->query('search', ''));

        return Inertia::render(
            'admin/compensation-plans/assignments/index',
            $this->planService->assignmentsData($search),
        );
    }

    public function searchWorkers(Request $request): JsonResponse
    {
        Gate::authorize('compensation.manage');

        $search = trim((string) $request->query('search', ''));

        return response()->json([
            'workers' => $this->planService->searchWorkers($search),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        Gate::authorize('compensation.manage');

        $validated = $request->validate([
            'code' => ['required', 'string', 'max:60', 'unique:worker_compensation_plans,code'],
            'name' => ['required', 'array'],
            'name.en' => ['required', 'string', 'max:120'],
            'name.hi' => ['nullable', 'string', 'max:120'],
            'description' => ['nullable', 'array'],
            'description.en' => ['nullable', 'string', 'max:1000'],
            'description.hi' => ['nullable', 'string', 'max:1000'],
            'pay_model' => ['required', Rule::enum(CompensationModel::class)],
            'currency' => ['required', 'string', 'size:3'],
            'hourly_rate_minor' => ['required', 'integer', 'min:0'],
            'per_booking_flat_minor' => ['required', 'integer', 'min:0'],
            'per_booking_percent_bps' => ['required', 'integer', 'min:0', 'max:10000'],
            'per_shift_flat_minor' => ['required', 'integer', 'min:0'],
            'tier_rank' => ['sometimes', 'integer', 'min:0'],
            'min_bookings_30d' => ['nullable', 'integer', 'min:0'],
            'min_rating' => ['nullable', 'numeric', 'min:0', 'max:5'],
            'active' => ['sometimes', 'boolean'],
        ]);

        $this->planService->createPlan($validated);

        return back()->with('success', __('messages.compensation_plan.created'));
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

        return back()->with('success', __('messages.compensation_plan.assigned'));
    }

    public function update(Request $request, WorkerCompensationPlan $plan): RedirectResponse
    {
        Gate::authorize('compensation.manage');

        $validated = $request->validate([
            'code' => ['required', 'string', 'max:60', 'unique:worker_compensation_plans,code,'.$plan->id],
            'name' => ['required', 'array'],
            'name.en' => ['required', 'string', 'max:120'],
            'name.hi' => ['nullable', 'string', 'max:120'],
            'description' => ['nullable', 'array'],
            'description.en' => ['nullable', 'string', 'max:1000'],
            'description.hi' => ['nullable', 'string', 'max:1000'],
            'pay_model' => ['required', Rule::enum(CompensationModel::class)],
            'currency' => ['required', 'string', 'size:3'],
            'hourly_rate_minor' => ['required', 'integer', 'min:0'],
            'per_booking_flat_minor' => ['required', 'integer', 'min:0'],
            'per_booking_percent_bps' => ['required', 'integer', 'min:0', 'max:10000'],
            'per_shift_flat_minor' => ['required', 'integer', 'min:0'],
            'tier_rank' => ['sometimes', 'integer', 'min:0'],
            'min_bookings_30d' => ['nullable', 'integer', 'min:0'],
            'min_rating' => ['nullable', 'numeric', 'min:0', 'max:5'],
            'active' => ['sometimes', 'boolean'],
        ]);

        $plan = $this->planService->updatePlan($plan, $validated);

        return back()->with('success', __('messages.compensation_plan.updated', ['name' => $plan->name]));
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

        $this->planService->updateAssignment($assignment, $validated);

        return back()->with('success', __('messages.compensation_plan.assignment_updated'));
    }
}
