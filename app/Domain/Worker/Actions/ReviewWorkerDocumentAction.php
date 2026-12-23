<?php

namespace App\Domain\Worker\Actions;

use App\Domain\Worker\Models\WorkerDocument;
use App\Enums\WorkerDocumentStatus;
use App\Jobs\SendTemplatedNotificationJob;
use App\Models\User;
use Illuminate\Validation\ValidationException;

class ReviewWorkerDocumentAction
{
    public function execute(
        WorkerDocument $document,
        User $reviewer,
        WorkerDocumentStatus $status,
        ?string $rejectionReason = null,
    ): WorkerDocument {
        if (! in_array($status, [WorkerDocumentStatus::Approved, WorkerDocumentStatus::Rejected], true)) {
            throw ValidationException::withMessages([
                'status' => ['Document review status must be approved or rejected.'],
            ]);
        }

        if ($status === WorkerDocumentStatus::Rejected && trim((string) $rejectionReason) === '') {
            throw ValidationException::withMessages([
                'rejection_reason' => ['A rejection reason is required when rejecting a document.'],
            ]);
        }

        $previous = $document->status->value;

        $document->update([
            'status' => $status,
            'reviewed_by' => $reviewer->id,
            'reviewed_at' => now(),
            'rejection_reason' => $status === WorkerDocumentStatus::Rejected ? trim((string) $rejectionReason) : null,
        ]);

        activity('worker_verification')
            ->causedBy($reviewer)
            ->performedOn($document)
            ->withProperties([
                'worker_id' => $document->worker_id,
                'document_type_id' => $document->document_type_id,
                'before_status' => $previous,
                'after_status' => $status->value,
                'reason' => $rejectionReason,
            ])
            ->log("Reviewed worker document ({$status->value})");

        $workerUserId = $document->worker?->user_id;
        if ($workerUserId) {
            SendTemplatedNotificationJob::dispatch(
                userId: $workerUserId,
                templateKey: $status === WorkerDocumentStatus::Approved
                    ? 'worker.document_approved_push'
                    : 'worker.document_rejected_push',
                data: [
                    'document_type_name' => $document->documentType?->name ?? 'KYC',
                    'rejection_reason' => $status === WorkerDocumentStatus::Rejected ? trim((string) $rejectionReason) : null,
                ],
                pushData: [
                    'document_id' => (string) $document->id,
                    'document_type_id' => (string) $document->document_type_id,
                    'status' => $status->value,
                ],
            );
        }

        return $document->refresh();
    }
}
