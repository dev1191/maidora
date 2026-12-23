<?php

namespace App\Domain\Worker\Actions;

use App\Domain\Worker\Models\WorkerDocument;
use App\Domain\Worker\Models\WorkerProfile;
use App\Domain\Worker\Models\WorkerService;
use App\Enums\WorkerApprovalStatus;
use App\Enums\WorkerDocumentStatus;
use App\Enums\WorkerServiceEligibilityStatus;
use App\Models\User;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class CreateWorkerAction
{
    /**
     * @param  array<string, mixed>  $data
     * @param  array<int, UploadedFile|null>  $documentFiles
     */
    public function execute(array $data, array $documentFiles = []): WorkerProfile
    {
        return DB::transaction(function () use ($data, $documentFiles): WorkerProfile {
            $user = User::query()->create([
                'name' => $data['display_name'],
                'phone' => $data['phone'],
                'email' => $data['email'] ?? null,
                'password' => Hash::make($data['password'] ?: Str::random(24)),
                'status' => 'active',
            ]);

            if ($data['avatar_file'] instanceof UploadedFile) {
                $user->addMedia($data['avatar_file'])->toMediaCollection('avatar');
            }

            $approvalStatus = $data['approval_status'] ?? WorkerApprovalStatus::Pending->value;

            $worker = WorkerProfile::query()->create([
                'user_id' => $user->id,
                'worker_code' => 'WRK-'.strtoupper(Str::random(6)),
                'display_name' => $data['display_name'],
                'home_zone_id' => $data['home_zone_id'] ?? null,
                'approval_status' => $approvalStatus,
                'availability_status' => $data['availability_status'] ?? 'offline',
                'approved_at' => $approvalStatus === WorkerApprovalStatus::Approved->value ? now() : null,
            ]);

            foreach ($data['service_ids'] ?? [] as $serviceId) {
                WorkerService::query()->create([
                    'worker_id' => $worker->id,
                    'service_id' => (int) $serviceId,
                    'eligibility_status' => WorkerServiceEligibilityStatus::Approved->value,
                ]);
            }

            foreach ($data['documents'] ?? [] as $idx => $doc) {
                $file = $documentFiles[$idx] ?? null;
                if (! $file instanceof UploadedFile) {
                    continue;
                }

                $path = $file->store('worker-documents', 'public');
                WorkerDocument::query()->create([
                    'worker_id' => $worker->id,
                    'document_type_id' => (int) $doc['document_type_id'],
                    'storage_path' => $path,
                    'original_filename' => $file->getClientOriginalName(),
                    'mime_type' => $file->getClientMimeType(),
                    'status' => WorkerDocumentStatus::Approved->value,
                ]);
            }

            return $worker;
        });
    }
}
