<?php

namespace App\Http\Controllers\Api\V1;

use App\Domain\Worker\Actions\UpsertWorkerOnboardingProfileAction;
use App\Domain\Worker\Models\WorkerDocumentType;
use App\Enums\WorkerDocumentStatus;
use App\Enums\WorkerDocumentSubmissionStatus;
use App\Enums\WorkerOnboardingStage;
use App\Http\Requests\Api\V1\UpsertWorkerProfileRequest;
use App\Models\User;
use Dedoc\Scramble\Attributes\Group;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

#[Group('Worker - Onboarding')]
class WorkerOnboardingController extends ApiController
{
    /**
     * Create or update the authenticated worker's onboarding profile.
     *
     * Call after registering/logging in via `/api/v1/auth/register/worker` or OTP.
     */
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
            'onboarding_stage' => $profile->onboarding_stage !== null
                ? $profile->onboarding_stage->value
                : WorkerOnboardingStage::Applied->value,
            'availability_status' => $profile->availability_status->value,
            'home_zone_id' => $profile->home_zone_id,
            'approved_at' => $profile->approved_at?->toIso8601String(),
        ]);
    }

    /**
     * Get the worker's current onboarding stage, approval status, and KYC document checklist.
     */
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
            $submissionStatus = match ($doc?->status) {
                WorkerDocumentStatus::Pending => WorkerDocumentSubmissionStatus::Pending,
                WorkerDocumentStatus::Approved => WorkerDocumentSubmissionStatus::Approved,
                WorkerDocumentStatus::Rejected => WorkerDocumentSubmissionStatus::Rejected,
                WorkerDocumentStatus::Expired => WorkerDocumentSubmissionStatus::Expired,
                default => WorkerDocumentSubmissionStatus::Missing,
            };

            return [
                'document_type_id' => $type->id,
                'name' => $type->name,
                'slug' => $type->slug,
                'is_required' => $type->is_required,
                'requires_expiry' => $type->requires_expiry,
                'submission_status' => $submissionStatus,
                'rejection_reason' => $doc?->rejection_reason,
                'expires_at' => $doc?->expires_at?->toDateString(),
            ];
        })->values();

        return $this->success([
            'onboarded' => $profile !== null,
            'worker_code' => $profile?->worker_code,
            'approval_status' => $profile?->approval_status->value,
            'onboarding_stage' => $profile?->onboarding_stage !== null
                ? $profile->onboarding_stage->value
                : WorkerOnboardingStage::Applied->value,
            'availability_status' => $profile?->availability_status->value,
            'approved_at' => $profile?->approved_at?->toIso8601String(),
            'documents_checklist' => $checklist,
        ]);
    }
}
