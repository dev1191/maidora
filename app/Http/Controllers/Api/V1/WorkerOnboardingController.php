<?php

namespace App\Http\Controllers\Api\V1;

use App\Domain\Worker\Actions\UpsertWorkerOnboardingProfileAction;
use App\Domain\Worker\Models\WorkerDocumentType;
use App\Http\Requests\Api\V1\UpsertWorkerProfileRequest;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class WorkerOnboardingController extends ApiController
{
    public function store(
        UpsertWorkerProfileRequest $request,
        UpsertWorkerOnboardingProfileAction $action,
    ): JsonResponse {
        /** @var User $user */
        $user = $request->user();
        $validated = $request->validated();

        $profile = $action->execute(
            user: $user,
            displayName: (string) $validated['display_name'],
            homeZoneId: isset($validated['home_zone_id']) ? (int) $validated['home_zone_id'] : null,
        );

        return $this->success([
            'id' => $profile->id,
            'worker_code' => $profile->worker_code,
            'display_name' => $profile->display_name,
            'approval_status' => $profile->approval_status->value,
            'availability_status' => $profile->availability_status->value,
            'home_zone_id' => $profile->home_zone_id,
            'approved_at' => $profile->approved_at?->toIso8601String(),
        ]);
    }

    public function status(Request $request): JsonResponse
    {
        /** @var User $user */
        $user = $request->user();
        $profile = $user->workerProfile()->with('documents')->first();

        $documentTypes = WorkerDocumentType::query()
            ->where('is_active', true)
            ->orderBy('sort_order')
            ->get();

        $latestByType = $profile?->documents
            ->sortByDesc('id')
            ->keyBy('document_type_id');

        $checklist = $documentTypes->map(function (WorkerDocumentType $type) use ($latestByType): array {
            $doc = $latestByType?->get($type->id);

            return [
                'document_type_id' => $type->id,
                'name' => $type->name,
                'slug' => $type->slug,
                'is_required' => $type->is_required,
                'requires_expiry' => $type->requires_expiry,
                'submission_status' => $doc?->status->value ?? 'missing',
                'rejection_reason' => $doc?->rejection_reason,
                'expires_at' => $doc?->expires_at?->toDateString(),
            ];
        })->values();

        return $this->success([
            'onboarded' => $profile !== null,
            'worker_code' => $profile?->worker_code,
            'approval_status' => $profile?->approval_status->value,
            'availability_status' => $profile?->availability_status->value,
            'approved_at' => $profile?->approved_at?->toIso8601String(),
            'documents_checklist' => $checklist,
        ]);
    }
}
