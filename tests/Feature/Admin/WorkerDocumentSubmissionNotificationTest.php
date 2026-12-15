<?php

use App\Domain\Identity\Support\PermissionCatalog;
use App\Domain\Worker\Actions\UploadWorkerDocumentAction;
use App\Domain\Worker\Models\WorkerDocument;
use App\Domain\Worker\Models\WorkerDocumentType;
use App\Domain\Worker\Models\WorkerProfile;
use App\Enums\WorkerDocumentStatus;
use App\Models\User;
use App\Notifications\WorkerDocumentSubmittedNotification;
use Database\Seeders\RoleAndPermissionSeeder;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Notification;
use Illuminate\Support\Facades\Storage;

test('eligible admins are notified when a worker submits a document', function () {
    Storage::fake('local');
    Notification::fake();

    app(RoleAndPermissionSeeder::class)->run();

    $eligibleRoles = [
        PermissionCatalog::ROLE_SUPER_ADMIN,
        PermissionCatalog::ROLE_OPERATIONS_MANAGER,
        PermissionCatalog::ROLE_WORKER_VERIFIER,
        PermissionCatalog::ROLE_SUPPORT_AGENT,
        PermissionCatalog::ROLE_CATALOG_MANAGER,
    ];

    $excludedRoles = [
        PermissionCatalog::ROLE_DISPATCHER,
        PermissionCatalog::ROLE_FINANCE,
    ];

    $eligibleUsers = collect($eligibleRoles)->map(fn ($role) => User::factory()->create()->syncRoles([$role]));
    $excludedUsers = collect($excludedRoles)->map(fn ($role) => User::factory()->create()->syncRoles([$role]));

    $worker = WorkerProfile::factory()->create();
    $documentType = WorkerDocumentType::factory()->create([
        'is_active' => true,
        'is_required' => true,
    ]);

    $action = app(UploadWorkerDocumentAction::class);
    $document = $action->execute(
        worker: $worker,
        documentType: $documentType,
        file: UploadedFile::fake()->create('document.pdf'),
    );

    expect($document->status)->toBe(WorkerDocumentStatus::Pending);

    $eligibleUsers->each(fn (User $user) => Notification::assertSentTo(
        $user,
        WorkerDocumentSubmittedNotification::class,
        fn ($notification) => $notification->document->id === $document->id,
    ));

    $excludedUsers->each(fn (User $user) => Notification::assertNotSentTo(
        $user,
        WorkerDocumentSubmittedNotification::class,
    ));
});

test('notification payload contains document and worker details', function () {
    Storage::fake('local');
    Notification::fake();

    app(RoleAndPermissionSeeder::class)->run();

    $admin = User::factory()->create();
    $admin->syncRoles([PermissionCatalog::ROLE_SUPER_ADMIN]);

    $worker = WorkerProfile::factory()->create([
        'display_name' => 'Test Worker',
    ]);
    $documentType = WorkerDocumentType::factory()->create([
        'is_active' => true,
        'name' => 'National ID / Citizenship',
    ]);

    $action = app(UploadWorkerDocumentAction::class);
    $action->execute(
        worker: $worker,
        documentType: $documentType,
        file: UploadedFile::fake()->create('id.pdf'),
    );

    $document = WorkerDocument::query()->where('worker_id', $worker->id)->first();

    Notification::assertSentTo(
        $admin,
        WorkerDocumentSubmittedNotification::class,
        function ($notification) use ($document): bool {
            return $notification->document->id === $document->id
                && $notification->document->status->value === WorkerDocumentStatus::Pending->value;
        },
    );
});
