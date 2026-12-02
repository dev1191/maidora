<?php

use App\Domain\Identity\Support\PermissionCatalog;
use App\Domain\Worker\Models\WorkerDocument;
use App\Domain\Worker\Models\WorkerDocumentType;
use App\Domain\Worker\Models\WorkerProfile;
use App\Enums\WorkerApprovalStatus;
use App\Enums\WorkerAvailabilityStatus;
use App\Enums\WorkerDocumentStatus;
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
