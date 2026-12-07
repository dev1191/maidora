<?php

namespace App\Domain\Worker\Actions;

use App\Domain\Worker\Models\WorkerDocument;
use App\Domain\Worker\Models\WorkerProfile;
use App\Domain\Worker\Models\WorkerService;
use App\Enums\WorkerApprovalStatus;
use App\Enums\WorkerDocumentStatus;
use App\Enums\WorkerServiceEligibilityStatus;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

class UpdateWorkerAction
{
    /**
     * @param  array<string, mixed>  $data
     * @param  array<int, UploadedFile|null>  $documentFiles
     */
    public function execute(WorkerProfile $worker, array $data, array $documentFiles = []): WorkerProfile
    {
        return DB::transaction(function () use ($worker, $data, $documentFiles): WorkerProfile {
            if ($worker->user) {
                $userUpdates = [
                    'name' => $data['display_name'],
                    'phone' => $data['phone'],
                    'email' => $data['email'] ?? null,
                ];
                if (! empty($data['password'])) {
                    $userUpdates['password'] = Hash::make($data['password']);
                }
                $worker->user->update($userUpdates);
            }

            $approvalStatus = $data['approval_status'] ?? $worker->approval_status->value;
            $worker->update([
                'display_name' => $data['display_name'],
                'home_zone_id' => $data['home_zone_id'] ?? null,
                'approval_status' => $approvalStatus,
                'availability_status' => $data['availability_status'] ?? $worker->availability_status->value,
                'approved_at' => $approvalStatus === WorkerApprovalStatus::Approved->value
                    ? ($worker->approved_at ?? now())
                    : null,
            ]);

            if (array_key_exists('service_ids', $data)) {
                WorkerService::query()->where('worker_id', $worker->id)->delete();
                foreach ($data['service_ids'] ?? [] as $serviceId) {
                    WorkerService::query()->create([
                        'worker_id' => $worker->id,
                        'service_id' => (int) $serviceId,
                        'eligibility_status' => WorkerServiceEligibilityStatus::Approved->value,
                    ]);
                }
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
