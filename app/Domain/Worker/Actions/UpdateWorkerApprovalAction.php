<?php

namespace App\Domain\Worker\Actions;

use App\Domain\Worker\Models\WorkerDocument;
use App\Domain\Worker\Models\WorkerDocumentType;
use App\Domain\Worker\Models\WorkerProfile;
use App\Enums\WorkerApprovalStatus;
use App\Enums\WorkerAvailabilityStatus;
use App\Enums\WorkerDocumentStatus;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class UpdateWorkerApprovalAction
{
    public function execute(
        WorkerProfile $worker,
        User $actor,
        WorkerApprovalStatus $targetStatus,
        ?string $reason = null,
    ): WorkerProfile {
        if (in_array($targetStatus, [WorkerApprovalStatus::Rejected, WorkerApprovalStatus::Suspended], true)
            && trim((string) $reason) === '') {
            throw ValidationException::withMessages([
                'reason' => ['A reason is required when rejecting or suspending a worker.'],
            ]);
        }

        if ($targetStatus === WorkerApprovalStatus::Approved) {
            $this->assertRequiredDocumentsApproved($worker);
        }

        $previousStatus = $worker->approval_status->value;

        DB::transaction(function () use ($worker, $targetStatus): void {
            $attributes = [
                'approval_status' => $targetStatus,
            ];

            if ($targetStatus === WorkerApprovalStatus::Approved) {
                $attributes['approved_at'] = $worker->approved_at ?? now();
            } else {
                $attributes['availability_status'] = WorkerAvailabilityStatus::Offline;
            }

            $worker->update($attributes);
        });

        activity('worker_verification')
            ->causedBy($actor)
            ->performedOn($worker)
            ->withProperties([
                'before_status' => $previousStatus,
                'after_status' => $targetStatus->value,
                'reason' => $reason,
            ])
            ->log("Updated worker approval status to {$targetStatus->value}");

        return $worker->refresh();
    }

    private function assertRequiredDocumentsApproved(WorkerProfile $worker): void
    {
        $requiredTypes = WorkerDocumentType::query()
            ->where('is_active', true)
            ->where('is_required', true)
            ->get();

        foreach ($requiredTypes as $type) {
            $hasApproved = WorkerDocument::query()
                ->where('worker_id', $worker->id)
                ->where('document_type_id', $type->id)
                ->where('status', WorkerDocumentStatus::Approved)
                ->where(function ($query): void {
                    $query->whereNull('expires_at')
                        ->orWhereDate('expires_at', '>=', now()->toDateString());
                })
                ->exists();

            if (! $hasApproved) {
                throw ValidationException::withMessages([
                    'approval_status' => ["Required document [{$type->name}] is missing, unapproved, or expired."],
                ]);
            }
        }
    }
}
