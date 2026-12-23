<?php

use App\Domain\Identity\Support\PermissionCatalog;
use App\Domain\Notification\Models\NotificationTemplate;
use App\Domain\Worker\Models\WorkerDocument;
use App\Domain\Worker\Models\WorkerDocumentType;
use App\Domain\Worker\Models\WorkerProfile;
use App\Enums\WorkerApprovalStatus;
use App\Enums\WorkerAvailabilityStatus;
use App\Enums\WorkerDocumentStatus;
use App\Jobs\SendTemplatedNotificationJob;
use Database\Seeders\NotificationTemplateSeeder;
use Illuminate\Support\Facades\Queue;
use Illuminate\Support\Facades\Storage;
use Spatie\Activitylog\Models\Activity;

test('verifier cannot approve worker until all active required documents are approved', function () {
    Storage::fake('local');

    $verifier = createStaffUser(PermissionCatalog::ROLE_WORKER_VERIFIER);
    $requiredType = WorkerDocumentType::factory()->create([
        'is_required' => true,
        'is_active' => true,
    ]);
    $worker = WorkerProfile::factory()->create([
        'approval_status' => WorkerApprovalStatus::Pending,
    ]);

    Storage::disk('local')->put('worker-documents/1/id.pdf', 'private-pdf-content');
    $document = WorkerDocument::factory()->create([
        'worker_id' => $worker->id,
        'document_type_id' => $requiredType->id,
        'storage_path' => 'worker-documents/1/id.pdf',
        'status' => WorkerDocumentStatus::Pending,
    ]);

    // Fails while required document is pending.
    $this->actingAs($verifier)
        ->patch(route('admin.workers.approval', $worker), [
            'approval_status' => WorkerApprovalStatus::Approved->value,
        ])
        ->assertSessionHasErrors('approval_status');

    // Private document download succeeds for authorized verifier and records audit log.
    $this->actingAs($verifier)
        ->get(route('admin.worker-documents.download', $document))
        ->assertOk();

    expect(Activity::query()->where('log_name', 'worker_verification')->exists())->toBeTrue();

    // Reject requires a reason.
    $this->actingAs($verifier)
        ->patch(route('admin.worker-documents.review', $document), [
            'status' => WorkerDocumentStatus::Rejected->value,
        ])
        ->assertSessionHasErrors('rejection_reason');

    // Approve document, then approve worker.
    $this->actingAs($verifier)
        ->patch(route('admin.worker-documents.review', $document), [
            'status' => WorkerDocumentStatus::Approved->value,
        ])
        ->assertRedirect();

    $this->actingAs($verifier)
        ->patch(route('admin.workers.approval', $worker), [
            'approval_status' => WorkerApprovalStatus::Approved->value,
        ])
        ->assertRedirect()
        ->assertSessionHasNoErrors();

    expect($worker->fresh()->approval_status)->toBe(WorkerApprovalStatus::Approved);
    expect($worker->fresh()->approved_at)->not->toBeNull();
});

test('reviewing a worker document queues a push notification to the worker', function () {
    Queue::fake();
    $this->seed(NotificationTemplateSeeder::class);

    expect(NotificationTemplate::query()->where('key', 'worker.document_approved_push')->exists())->toBeTrue();
    expect(NotificationTemplate::query()->where('key', 'worker.document_rejected_push')->exists())->toBeTrue();
    expect(NotificationTemplate::query()->where('key', 'worker.documents_approved_push')->exists())->toBeTrue();

    $verifier = createStaffUser(PermissionCatalog::ROLE_WORKER_VERIFIER);
    $type = WorkerDocumentType::factory()->create(['is_required' => true, 'is_active' => true]);
    $worker = WorkerProfile::factory()->create(['approval_status' => WorkerApprovalStatus::Pending]);
    $document = WorkerDocument::factory()->create([
        'worker_id' => $worker->id,
        'document_type_id' => $type->id,
        'status' => WorkerDocumentStatus::Pending,
    ]);

    $this->actingAs($verifier)
        ->patch(route('admin.worker-documents.review', $document), [
            'status' => WorkerDocumentStatus::Rejected->value,
            'rejection_reason' => 'Blurry image',
        ])
        ->assertRedirect();

    Queue::assertPushed(SendTemplatedNotificationJob::class, function (SendTemplatedNotificationJob $job) use ($worker, $document): bool {
        return $job->userId === $worker->user_id
            && $job->templateKey === 'worker.document_rejected_push'
            && $job->data['rejection_reason'] === 'Blurry image'
            && $job->pushData['document_id'] === (string) $document->id
            && $job->pushData['status'] === WorkerDocumentStatus::Rejected->value;
    });

    $this->actingAs($verifier)
        ->patch(route('admin.worker-documents.review', $document), [
            'status' => WorkerDocumentStatus::Approved->value,
        ])
        ->assertRedirect();

    Queue::assertPushed(SendTemplatedNotificationJob::class, function (SendTemplatedNotificationJob $job) use ($worker): bool {
        return $job->userId === $worker->user_id
            && $job->templateKey === 'worker.document_approved_push'
            && $job->pushData['status'] === WorkerDocumentStatus::Approved->value;
    });
});

test('suspending worker requires workers manage permission and forces offline availability', function () {
    $verifier = createStaffUser(PermissionCatalog::ROLE_WORKER_VERIFIER);
    $ops = createStaffUser(PermissionCatalog::ROLE_OPERATIONS_MANAGER);

    $worker = WorkerProfile::factory()->approved()->create([
        'availability_status' => WorkerAvailabilityStatus::Online,
    ]);

    $this->actingAs($verifier)
        ->patch(route('admin.workers.approval', $worker), [
            'approval_status' => WorkerApprovalStatus::Suspended->value,
            'reason' => 'Repeated no-show',
        ])
        ->assertForbidden();

    $this->actingAs($ops)
        ->patch(route('admin.workers.approval', $worker), [
            'approval_status' => WorkerApprovalStatus::Suspended->value,
            'reason' => 'Repeated no-show',
        ])
        ->assertRedirect()
        ->assertSessionHasNoErrors();

    $fresh = $worker->fresh();
    expect($fresh->approval_status)->toBe(WorkerApprovalStatus::Suspended);
    expect($fresh->availability_status)->toBe(WorkerAvailabilityStatus::Offline);
});
