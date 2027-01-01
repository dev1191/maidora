<?php

namespace App\Http\Controllers\Admin;

use App\Domain\Booking\Models\Booking;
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
use App\Domain\Worker\Services\AdminWorkerService;
use App\Domain\Zone\Models\ServiceZone;
use App\Enums\WorkerApprovalStatus;
use App\Enums\WorkerOnboardingStage;
use App\Enums\WorkerServiceEligibilityStatus;
use App\Http\Controllers\Controller;
use App\Jobs\SendTemplatedNotificationJob;
use App\Models\User;
use App\Queries\WorkerListQuery;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class AdminWorkerController extends Controller
{
    public function __construct(
        private readonly AdminWorkerService $workerService,
    ) {}

    public function index(Request $request, WorkerListQuery $query): Response
    {
        Gate::authorize('workers.view');

        return Inertia::render('admin/workers/index', [
            'workers' => $query->paginate($request, 15),
            ...$this->workerService->formOptions(),
            'filters' => $query->filters($request, ['search', 'status', 'zone_id']),
        ]);
    }

    public function create(): Response
    {
        Gate::authorize('workers.manage');

        return Inertia::render('admin/workers/create', $this->workerService->formOptions());
    }

    public function store(Request $request, CreateWorkerAction $action): RedirectResponse
    {
        Gate::authorize('workers.manage');

        $validated = $request->validate([
            'display_name' => ['required', 'string', 'max:120'],
            'phone' => ['required', 'string', 'max:20', 'unique:users,phone'],
            'email' => ['nullable', 'email', 'max:255', 'unique:users,email'],
            'password' => ['nullable', 'string', 'min:8', 'max:100'],
            'avatar' => ['nullable', 'file', 'mimes:jpeg,jpg,png,webp,svg', 'max:2048'],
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

        // Handle profile avatar upload
        if ($request->hasFile('avatar')) {
            $validated['avatar_file'] = $request->file('avatar');
        }

        $action->execute($validated, $documentFiles);

        return redirect()->route('admin.workers.index')->with('success', __('messages.worker.created'));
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

        $workerServiceStatuses = WorkerService::query()
            ->where('worker_id', $worker->id)
            ->pluck('eligibility_status', 'service_id');

        $allServices = Service::query()
            ->orderBy('name')
            ->get(['id', 'name'])
            ->map(fn (Service $service): array => [
                'id' => $service->id,
                'name' => $service->name,
                'eligibility_status' => isset($workerServiceStatuses[$service->id])
                    ? ($workerServiceStatuses[$service->id] instanceof WorkerServiceEligibilityStatus
                        ? $workerServiceStatuses[$service->id]->value
                        : (string) $workerServiceStatuses[$service->id])
                    : null,
            ]);

        return Inertia::render('admin/workers/edit', [
            'worker' => [
                'id' => $worker->id,
                'display_name' => $worker->display_name,
                'phone' => $worker->user->phone ?? '',
                'email' => $worker->user->email ?? '',
                'avatar' => $worker->user->avatar ?? null,
                'home_zone_id' => $worker->home_zone_id ? (string) $worker->home_zone_id : '',
                'approval_status' => $worker->approval_status->value,
                'onboarding_stage' => $worker->onboarding_stage ?? WorkerOnboardingStage::Applied->value,
                'availability_status' => $worker->availability_status->value,
                'service_ids' => $serviceIds,
            ],
            'services' => $allServices,
            'zones' => ServiceZone::query()->orderBy('name')->get(['id', 'name']),
            'compensationPlans' => WorkerCompensationPlan::query()->orderBy('id')->get(['id', 'name'])
                ->map(fn (WorkerCompensationPlan $plan): array => ['id' => $plan->id, 'name' => $plan->name])
                ->values()
                ->all(),
            'documentTypes' => WorkerDocumentType::query()->orderBy('name')->get(['id', 'name'])
                ->map(fn (WorkerDocumentType $type): array => ['id' => $type->id, 'name' => $type->name])
                ->values()
                ->all(),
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

        // Handle profile avatar upload / removal
        if ($request->hasFile('avatar')) {
            $worker->user->addMediaFromRequest('avatar')->toMediaCollection('avatar');
        } elseif ($request->input('avatar') === null && $worker->user?->getMedia('avatar')->count() > 0) {
            $worker->user->clearMediaCollection('avatar');
        }

        $action->execute($worker, $validated, $documentFiles);

        return redirect()->route('admin.workers.index')->with('success', __('messages.worker.updated'));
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
                'lunch_start' => $worker->lunch_start ?? '13:00',
                'lunch_end' => $worker->lunch_end ?? '14:00',
                'instant_enabled' => (bool) ($worker->instant_enabled ?? false),
                'working_hours' => $worker->working_hours,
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
                    'avatar' => $worker->user?->avatar,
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

    public function destroy(WorkerProfile $worker): RedirectResponse
    {
        Gate::authorize('workers.manage');

        if (Booking::query()->where('customer_id', $worker->user_id)->exists()) {
            return back()->with('error', __('messages.worker.cannot_delete_with_bookings'));
        }

        $worker->user?->delete();

        return back()->with('success', __('messages.worker.deleted'));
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

        return back()->with('success', __('messages.worker.service_eligibility_updated'));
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

        return back()->with('success', __('messages.worker.status_updated', ['status' => $targetStatus->value]));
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

        if ($updated > 0 && $worker->user_id) {
            SendTemplatedNotificationJob::dispatch(
                userId: $worker->user_id,
                templateKey: 'worker.documents_approved_push',
                data: ['documents_count' => $updated],
                pushData: ['status' => 'approved'],
            );
        }

        return back()->with('success', __('messages.worker.documents_approved', ['count' => $updated]));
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

        return back()->with('success', __('messages.worker.services_approved', ['count' => $services->count()]));
    }

    public function updateSchedule(Request $request, WorkerProfile $worker): RedirectResponse
    {
        Gate::authorize('workers.manage');

        $validated = $request->validate([
            'lunch_start' => ['required', 'string', 'size:5'],
            'lunch_end' => ['required', 'string', 'size:5'],
            'instant_enabled' => ['sometimes', 'boolean'],
            'working_hours' => ['sometimes', 'nullable', 'array'],
            'working_hours.*.start' => ['required_with:working_hours', 'string', 'size:5'],
            'working_hours.*.end' => ['required_with:working_hours', 'string', 'size:5'],
        ]);

        $worker->forceFill([
            'lunch_start' => $validated['lunch_start'],
            'lunch_end' => $validated['lunch_end'],
            'instant_enabled' => (bool) ($validated['instant_enabled'] ?? $worker->instant_enabled),
            'working_hours' => $validated['working_hours'] ?? $worker->working_hours,
        ])->save();

        return back()->with('success', __('messages.worker.schedule_updated'));
    }
}
