<?php

namespace App\Http\Controllers\Admin;

use App\Domain\Catalog\Models\Service;
use App\Domain\Compensation\Models\WorkerCompensationPlan;
use App\Domain\Compensation\Models\WorkerShift;
use App\Domain\Worker\Actions\CreateWorkerAction;
use App\Domain\Worker\Actions\ReviewWorkerServiceAction;
use App\Domain\Worker\Actions\UpdateWorkerAction;
use App\Domain\Worker\Actions\UpdateWorkerApprovalAction;
use App\Domain\Worker\Models\WorkerDocument;
use App\Domain\Worker\Models\WorkerDocumentType;
use App\Domain\Worker\Models\WorkerProfile;
use App\Domain\Worker\Models\WorkerService;
use App\Domain\Zone\Models\ServiceZone;
use App\Enums\WorkerApprovalStatus;
use App\Enums\WorkerOnboardingStage;
use App\Enums\WorkerServiceEligibilityStatus;
use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class AdminWorkerController extends Controller
{
    public function index(Request $request): Response
    {
        Gate::authorize('workers.view');

        $search = trim((string) $request->string('search'));
        $status = trim((string) $request->string('status'));
        $zoneId = $request->integer('zone_id');

        $workers = WorkerProfile::query()
            ->with(['user:id,phone,email,status', 'homeZone:id,name,code'])
            ->withCount('documents')
            ->when($search !== '', function ($query) use ($search): void {
                $query->where(function ($sub) use ($search): void {
                    $sub->where('display_name', 'like', "%{$search}%")
                        ->orWhere('worker_code', 'like', "%{$search}%")
                        ->orWhereHas('user', fn ($u) => $u->where('phone', 'like', "%{$search}%"));
                });
            })
            ->when($status !== '', fn ($query) => $query->where('approval_status', $status))
            ->when($zoneId > 0, fn ($query) => $query->where('home_zone_id', $zoneId))
            ->latest('id')
            ->paginate(15)
            ->withQueryString()
            ->through(fn (WorkerProfile $worker): array => [
                'id' => $worker->id,
                'worker_code' => $worker->worker_code,
                'display_name' => $worker->display_name,
                'phone' => demo_mask_phone($worker->user?->phone),
                'approval_status' => $worker->approval_status->value,
                'onboarding_stage' => $worker->onboarding_stage ?? WorkerOnboardingStage::Applied->value,
                'availability_status' => $worker->availability_status->value,
                'home_zone' => $worker->homeZone?->name,
                'documents_count' => $worker->documents_count,
                'approved_at' => $worker->approved_at?->toDateString(),
                'created_at' => $worker->created_at?->toDateString(),
            ]);

        return Inertia::render('admin/workers/index', [
            'workers' => $workers,
            'zones' => ServiceZone::query()->orderBy('name')->get(['id', 'name']),
            'services' => Service::query()->orderBy('name')->get(['id', 'name']),
            'compensationPlans' => WorkerCompensationPlan::query()->orderBy('id')->get(['id', 'name']),
            'documentTypes' => WorkerDocumentType::query()->orderBy('name')->get(['id', 'name']),
            'filters' => [
                'search' => $search,
                'status' => $status,
                'zone_id' => $zoneId > 0 ? (string) $zoneId : '',
            ],
        ]);
    }

    public function create(): Response
    {
        Gate::authorize('workers.manage');

        return Inertia::render('admin/workers/create', [
            'zones' => ServiceZone::query()->orderBy('name')->get(['id', 'name']),
            'services' => Service::query()->orderBy('name')->get(['id', 'name']),
            'compensationPlans' => WorkerCompensationPlan::query()->orderBy('id')->get(['id', 'name']),
            'documentTypes' => WorkerDocumentType::query()->orderBy('name')->get(['id', 'name']),
        ]);
    }

    public function store(Request $request, CreateWorkerAction $action): RedirectResponse
    {
        Gate::authorize('workers.manage');

        $validated = $request->validate([
            'display_name' => ['required', 'string', 'max:120'],
            'phone' => ['required', 'string', 'max:20', 'unique:users,phone'],
            'email' => ['nullable', 'email', 'max:255', 'unique:users,email'],
            'password' => ['nullable', 'string', 'min:8', 'max:100'],
            'home_zone_id' => ['nullable', 'integer', 'exists:service_zones,id'],
            'approval_status' => ['sometimes', Rule::enum(WorkerApprovalStatus::class)],
            'availability_status' => ['sometimes', 'string', 'in:online,offline'],
            'compensation_plan_id' => ['nullable', 'integer', 'exists:worker_compensation_plans,id'],
            'service_ids' => ['sometimes', 'array'],
            'service_ids.*' => ['integer', 'exists:services,id'],
            'documents' => ['sometimes', 'array'],
            'documents.*.document_type_id' => ['required', 'integer', 'exists:worker_document_types,id'],
            'documents.*.document_file' => ['required', 'file', 'mimes:jpg,jpeg,png,pdf', 'max:5120'],
        ]);

        $documentFiles = [];
        foreach ($validated['documents'] ?? [] as $idx => $doc) {
            $documentFiles[$idx] = $request->file("documents.{$idx}.document_file");
        }

        $action->execute($validated, $documentFiles);

        return redirect()->route('admin.workers.index')->with('success', 'Worker created successfully.');
    }

    public function edit(WorkerProfile $worker): Response
    {
        Gate::authorize('workers.manage');

        $worker->load(['user:id,name,phone,email']);

        $serviceIds = WorkerService::query()
            ->where('worker_id', $worker->id)
            ->pluck('service_id')
            ->values()
            ->all();

        $workerServices = WorkerService::query()
            ->where('worker_id', $worker->id)
            ->with('service:id,name')
            ->get()
            ->map(fn (WorkerService $ws): array => [
                'id' => $ws->service_id,
                'name' => $ws->service->name,
                'eligibility_status' => $ws->eligibility_status->value,
            ]);

        return Inertia::render('admin/workers/edit', [
            'worker' => [
                'id' => $worker->id,
                'display_name' => $worker->display_name,
                'phone' => $worker->user->phone ?? '',
                'email' => $worker->user->email ?? '',
                'home_zone_id' => $worker->home_zone_id ? (string) $worker->home_zone_id : '',
                'approval_status' => $worker->approval_status->value,
                'onboarding_stage' => $worker->onboarding_stage ?? WorkerOnboardingStage::Applied->value,
                'availability_status' => $worker->availability_status->value,
                'service_ids' => $serviceIds,
            ],
            'services' => $workerServices,
            'zones' => ServiceZone::query()->orderBy('name')->get(['id', 'name']),
            'compensationPlans' => WorkerCompensationPlan::query()->orderBy('id')->get(['id', 'name']),
            'documentTypes' => WorkerDocumentType::query()->orderBy('name')->get(['id', 'name']),
        ]);
    }

    public function update(Request $request, WorkerProfile $worker, UpdateWorkerAction $action): RedirectResponse
    {
        Gate::authorize('workers.manage');

        $validated = $request->validate([
            'display_name' => ['required', 'string', 'max:120'],
            'phone' => ['required', 'string', 'max:20', Rule::unique('users', 'phone')->ignore($worker->user_id)],
            'email' => ['nullable', 'email', 'max:255', Rule::unique('users', 'email')->ignore($worker->user_id)],
            'password' => ['nullable', 'string', 'min:8', 'max:100'],
            'home_zone_id' => ['nullable', 'integer', 'exists:service_zones,id'],
            'approval_status' => ['sometimes', Rule::enum(WorkerApprovalStatus::class)],
            'availability_status' => ['sometimes', 'string', 'in:online,offline'],
            'service_ids' => ['sometimes', 'array'],
            'service_ids.*' => ['integer', 'exists:services,id'],
            'documents' => ['sometimes', 'array'],
            'documents.*.document_type_id' => ['required', 'integer', 'exists:worker_document_types,id'],
            'documents.*.document_file' => ['required', 'file', 'mimes:jpg,jpeg,png,pdf', 'max:5120'],
        ]);

        $documentFiles = [];
        foreach ($validated['documents'] ?? [] as $idx => $doc) {
            $documentFiles[$idx] = $request->file("documents.{$idx}.document_file");
        }

        $action->execute($worker, $validated, $documentFiles);

        return redirect()->route('admin.workers.index')->with('success', 'Worker updated successfully.');
    }

    public function show(Request $request, WorkerProfile $worker): Response
    {
        Gate::authorize('workers.view');

        $period = (string) $request->string('period', 'monthly');
        if (! in_array($period, ['daily', 'weekly', 'monthly'], true)) {
            $period = 'monthly';
        }

        $startDate = match ($period) {
            'daily' => now()->startOfDay(),
            'weekly' => now()->startOfWeek(),
            default => now()->startOfMonth(),
        };

        $eligibleMinutes = (int) WorkerShift::query()
            ->where('worker_profile_id', $worker->id)
            ->where('shift_date', '>=', $startDate->toDateString())
            ->sum('eligible_minutes');

        $shiftsCount = WorkerShift::query()
            ->where('worker_profile_id', $worker->id)
            ->where('shift_date', '>=', $startDate->toDateString())
            ->count();

        $earningsMinor = (int) DB::table('worker_earnings')
            ->where('worker_profile_id', $worker->id)
            ->where('created_at', '>=', $startDate)
            ->sum('net_minor');

        $worker->load([
            'user:id,name,phone,email,status',
            'homeZone:id,name,code',
            'documents.documentType:id,name,slug,is_required,requires_expiry',
            'documents.reviewer:id,name,email',
            'workerServices.service:id,name,slug',
        ]);

        return Inertia::render('admin/workers/show', [
            'report' => [
                'period' => $period,
                'hours_worked' => round($eligibleMinutes / 60, 1),
                'shifts_count' => $shiftsCount,
                'earnings_inr' => round($earningsMinor / 100, 2),
                'rating_average' => (float) ($worker->rating_average ?? 0),
                'rating_count' => (int) ($worker->rating_count ?? 0),
            ],
            'worker' => [
                'id' => $worker->id,
                'worker_code' => $worker->worker_code,
                'display_name' => $worker->display_name,
                'approval_status' => $worker->approval_status->value,
                'onboarding_stage' => $worker->onboarding_stage ?? WorkerOnboardingStage::Applied->value,
                'availability_status' => $worker->availability_status->value,
                'rating_average' => $worker->rating_average,
                'rating_count' => $worker->rating_count,
                'approved_at' => $worker->approved_at?->toIso8601String(),
                'home_zone' => $worker->homeZone ? [
                    'id' => $worker->homeZone->id,
                    'name' => $worker->homeZone->name,
                    'code' => $worker->homeZone->code,
                ] : null,
                'user' => [
                    'id' => $worker->user?->id,
                    'phone' => demo_mask_phone($worker->user?->phone),
                    'email' => demo_mask_email($worker->user?->email),
                    'status' => $worker->user?->status?->value,
                ],
                'documents' => $worker->documents->map(fn (WorkerDocument $doc): array => [
                    'id' => $doc->id,
                    'type_name' => $doc->documentType?->name,
                    'is_required' => $doc->documentType->is_required ?? false,
                    'original_filename' => $doc->original_filename,
                    'document_number' => $doc->document_number,
                    'issued_at' => $doc->issued_at?->toDateString(),
                    'expires_at' => $doc->expires_at?->toDateString(),
                    'status' => $doc->status->value,
                    'rejection_reason' => $doc->rejection_reason,
                    'reviewed_by' => $doc->reviewer?->name,
                    'reviewed_at' => $doc->reviewed_at?->toDateString(),
                    'created_at' => $doc->created_at?->toDateString(),
                ])->values()->all(),
                'services' => $worker->workerServices->map(fn (WorkerService $ws): array => [
                    'id' => $ws->id,
                    'service_id' => $ws->service_id,
                    'service_name' => $ws->service?->name,
                    'eligibility_status' => $ws->eligibility_status->value,
                    'approved_at' => $ws->approved_at?->toDateString(),
                ])->values()->all(),
            ],
        ]);
    }

    public function reviewService(
        Request $request,
        WorkerProfile $worker,
        WorkerService $workerService,
        ReviewWorkerServiceAction $action,
    ): RedirectResponse {
        Gate::authorize('workers.verify');

        if ($workerService->worker_id !== $worker->id) {
            abort(404);
        }

        $validated = $request->validate([
            'eligibility_status' => ['required', Rule::enum(WorkerServiceEligibilityStatus::class)],
        ]);

        /** @var User $actor */
        $actor = $request->user();

        $action->execute(
            $workerService,
            $actor,
            WorkerServiceEligibilityStatus::from((string) $validated['eligibility_status']),
        );

        return back()->with('success', 'Worker service eligibility updated.');
    }

    public function updateApproval(
        Request $request,
        WorkerProfile $worker,
        UpdateWorkerApprovalAction $action,
    ): RedirectResponse {
        $validated = $request->validate([
            'approval_status' => ['required', Rule::enum(WorkerApprovalStatus::class)],
            'reason' => ['nullable', 'string', 'max:500'],
        ]);

        $targetStatus = WorkerApprovalStatus::from((string) $validated['approval_status']);

        if ($targetStatus === WorkerApprovalStatus::Suspended) {
            Gate::authorize('workers.manage');
        } else {
            Gate::authorize('workers.verify');
        }

        /** @var User $actor */
        $actor = $request->user();

        $action->execute($worker, $actor, $targetStatus, $validated['reason'] ?? null);

        return back()->with('success', "Worker status updated to [{$targetStatus->value}].");
    }

    public function approveAllDocuments(Request $request, WorkerProfile $worker): RedirectResponse
    {
        Gate::authorize('workers.verify');

        /** @var User $actor */
        $actor = $request->user();

        $updated = $worker->documents()
            ->where('status', '!=', 'approved')
            ->update([
                'status' => 'approved',
                'reviewed_by' => $actor->id,
                'reviewed_at' => now(),
            ]);

        return back()->with('success', "{$updated} KYC document(s) approved.");
    }

    public function approveAllServices(
        Request $request,
        WorkerProfile $worker,
        ReviewWorkerServiceAction $action,
    ): RedirectResponse {
        Gate::authorize('workers.verify');

        /** @var User $actor */
        $actor = $request->user();

        $services = WorkerService::query()
            ->where('worker_profile_id', $worker->id)
            ->where('eligibility_status', '!=', WorkerServiceEligibilityStatus::Approved)
            ->get();

        foreach ($services as $workerService) {
            $action->execute(
                $workerService,
                $actor,
                WorkerServiceEligibilityStatus::Approved,
            );
        }

        return back()->with('success', "{$services->count()} service(s) approved.");
    }

    public function updateSchedule(Request $request, WorkerProfile $worker): RedirectResponse
    {
        Gate::authorize('workers.manage');

        $validated = $request->validate([
            'lunch_start' => ['required', 'string', 'size:5'],
            'lunch_end' => ['required', 'string', 'size:5'],
        ]);

        $worker->forceFill([
            'lunch_start' => $validated['lunch_start'],
            'lunch_end' => $validated['lunch_end'],
        ])->save();

        return back()->with('success', 'Worker lunch schedule updated.');
    }
}
