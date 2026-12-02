<?php

namespace App\Http\Controllers\Admin;

use App\Domain\Worker\Actions\ReviewWorkerServiceAction;
use App\Domain\Worker\Actions\UpdateWorkerApprovalAction;
use App\Domain\Worker\Models\WorkerDocument;
use App\Domain\Worker\Models\WorkerProfile;
use App\Domain\Worker\Models\WorkerService;
use App\Domain\Zone\Models\ServiceZone;
use App\Enums\WorkerApprovalStatus;
use App\Enums\WorkerServiceEligibilityStatus;
use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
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
                'availability_status' => $worker->availability_status->value,
                'home_zone' => $worker->homeZone?->name,
                'documents_count' => $worker->documents_count,
                'approved_at' => $worker->approved_at?->toDateString(),
                'created_at' => $worker->created_at?->toDateString(),
            ]);

        return Inertia::render('admin/workers/index', [
            'workers' => $workers,
            'zones' => ServiceZone::query()->orderBy('name')->get(['id', 'name']),
            'filters' => [
                'search' => $search,
                'status' => $status,
                'zone_id' => $zoneId > 0 ? (string) $zoneId : '',
            ],
        ]);
    }

    public function show(WorkerProfile $worker): Response
    {
        Gate::authorize('workers.view');

        $worker->load([
            'user:id,name,phone,email,status',
            'homeZone:id,name,code',
            'documents.documentType:id,name,slug,is_required,requires_expiry',
            'documents.reviewer:id,name,email',
            'workerServices.service:id,name,slug',
        ]);

        return Inertia::render('admin/workers/show', [
            'worker' => [
                'id' => $worker->id,
                'worker_code' => $worker->worker_code,
                'display_name' => $worker->display_name,
                'approval_status' => $worker->approval_status->value,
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
                    'status' => $worker->user?->status->value,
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
}
