<?php

namespace Database\Seeders;

use App\Domain\Catalog\Models\Service;
use App\Domain\Compensation\Models\WorkerCompensationPlan;
use App\Domain\Compensation\Models\WorkerCompensationPlanAssignment;
use App\Domain\Worker\Models\WorkerDocument;
use App\Domain\Worker\Models\WorkerDocumentType;
use App\Domain\Worker\Models\WorkerProfile;
use App\Domain\Worker\Models\WorkerService;
use App\Domain\Zone\Models\ServiceZone;
use App\Enums\WorkerApprovalStatus;
use App\Enums\WorkerDocumentStatus;
use App\Enums\WorkerServiceEligibilityStatus;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;

class WorkerSeeder extends Seeder
{
    public function run(): void
    {
        $zoneId = ServiceZone::query()->value('id');
        $serviceIds = Service::query()->limit(3)->pluck('id');
        $documentTypeIds = WorkerDocumentType::query()->limit(2)->pluck('id');
        $silverPlanId = WorkerCompensationPlan::query()->where('code', 'SILVER')->value('id');

        $workers = [
            [
                'name' => 'Chandra Kali',
                'phone' => '+919876543210',
                'email' => 'chandra.kali@maidora.test',
                'worker_code' => 'WRK-1001',
                'rating_average' => 4.7,
                'rating_count' => 180,
            ],
            [
                'name' => 'Sunita Devi',
                'phone' => '+919876543211',
                'email' => 'sunita.devi@maidora.test',
                'worker_code' => 'WRK-1002',
                'rating_average' => 4.8,
                'rating_count' => 124,
            ],
            [
                'name' => 'Rekha Sharma',
                'phone' => '+919876543212',
                'email' => 'rekha.sharma@maidora.test',
                'worker_code' => 'WRK-1003',
                'rating_average' => 4.6,
                'rating_count' => 92,
            ],
        ];

        foreach ($workers as $data) {
            $user = User::query()->firstOrCreate(
                ['phone' => $data['phone']],
                [
                    'name' => $data['name'],
                    'email' => $data['email'],
                    'password' => Hash::make('password'),
                    'status' => 'active',
                ],
            );

            $profile = WorkerProfile::query()->firstOrCreate(
                ['user_id' => $user->id],
                [
                    'worker_code' => $data['worker_code'],
                    'display_name' => $data['name'],
                    'home_zone_id' => $zoneId,
                    'approval_status' => WorkerApprovalStatus::Approved->value,
                    'availability_status' => 'online',
                    'rating_average' => $data['rating_average'],
                    'rating_count' => $data['rating_count'],
                    'approved_at' => now(),
                ],
            );

            if ($silverPlanId) {
                WorkerCompensationPlanAssignment::query()->firstOrCreate(
                    [
                        'worker_profile_id' => $profile->id,
                        'compensation_plan_id' => $silverPlanId,
                    ],
                    [
                        'effective_from' => now()->toDateString(),
                    ],
                );
            }

            foreach ($serviceIds as $serviceId) {
                WorkerService::query()->firstOrCreate(
                    [
                        'worker_id' => $profile->id,
                        'service_id' => $serviceId,
                    ],
                    [
                        'eligibility_status' => WorkerServiceEligibilityStatus::Approved->value,
                    ],
                );
            }

            foreach ($documentTypeIds as $docTypeId) {
                $path = "worker-documents/seeded-{$profile->id}-{$docTypeId}.png";
                if (! Storage::disk('public')->exists($path)) {
                    $png = base64_decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==');
                    Storage::disk('public')->put($path, $png);
                }

                WorkerDocument::query()->updateOrCreate(
                    [
                        'worker_id' => $profile->id,
                        'document_type_id' => $docTypeId,
                    ],
                    [
                        'storage_path' => $path,
                        'original_filename' => "document-{$docTypeId}.png",
                        'mime_type' => 'image/png',
                        'status' => WorkerDocumentStatus::Approved->value,
                    ],
                );
            }
        }
    }
}
