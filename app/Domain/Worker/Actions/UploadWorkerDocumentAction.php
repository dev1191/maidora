<?php

namespace App\Domain\Worker\Actions;

use App\Domain\Identity\Support\PermissionCatalog;
use App\Domain\Worker\Models\WorkerDocument;
use App\Domain\Worker\Models\WorkerDocumentType;
use App\Domain\Worker\Models\WorkerProfile;
use App\Enums\WorkerDocumentStatus;
use App\Models\User;
use App\Notifications\WorkerDocumentSubmittedNotification;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Notification;
use Illuminate\Validation\ValidationException;

class UploadWorkerDocumentAction
{
    public function execute(
        WorkerProfile $worker,
        WorkerDocumentType $documentType,
        UploadedFile $file,
        ?string $documentNumber = null,
        ?string $issuedAt = null,
        ?string $expiresAt = null,
    ): WorkerDocument {
        if (! $documentType->is_active) {
            throw ValidationException::withMessages([
                'document_type_id' => ['This document type is currently not accepting submissions.'],
            ]);
        }

        if ($documentType->requires_expiry && ($expiresAt === null || $expiresAt === '')) {
            throw ValidationException::withMessages([
                'expires_at' => ['An expiry date is required for this document type.'],
            ]);
        }

        $storagePath = $file->store("worker-documents/{$worker->id}", 'local');

        if ($storagePath === false) {
            throw ValidationException::withMessages([
                'file' => ['Unable to store uploaded document securely.'],
            ]);
        }

        $document = DB::transaction(function () use (
            $worker,
            $documentType,
            $file,
            $storagePath,
            $documentNumber,
            $issuedAt,
            $expiresAt,
        ): WorkerDocument {
            WorkerDocument::query()
                ->where('worker_id', $worker->id)
                ->where('document_type_id', $documentType->id)
                ->where('status', WorkerDocumentStatus::Pending)
                ->update(['status' => WorkerDocumentStatus::Expired]);

            return WorkerDocument::query()->create([
                'worker_id' => $worker->id,
                'document_type_id' => $documentType->id,
                'storage_path' => $storagePath,
                'original_filename' => $file->getClientOriginalName(),
                'mime_type' => $file->getClientMimeType(),
                'document_number' => $documentNumber,
                'issued_at' => $issuedAt,
                'expires_at' => $expiresAt,
                'status' => WorkerDocumentStatus::Pending,
            ]);
        });

        // Notify eligible admins (all roles except Dispatcher and Finance)
        $admins = User::query()
            ->whereHas('roles', function ($query): void {
                $query->whereNotIn('name', [
                    PermissionCatalog::ROLE_DISPATCHER,
                    PermissionCatalog::ROLE_FINANCE,
                ]);
            })
            ->distinct()
            ->get();

        Notification::send(
            $admins,
            new WorkerDocumentSubmittedNotification($document),
        );

        return $document;
    }
}
