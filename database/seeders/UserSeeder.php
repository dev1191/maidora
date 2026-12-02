<?php

namespace Database\Seeders;

use App\Domain\Customer\Models\CustomerProfile;
use App\Domain\Worker\Models\WorkerProfile;
use App\Domain\Zone\Models\ServiceZone;
use App\Enums\UserStatus;
use App\Enums\WorkerApprovalStatus;
use App\Enums\WorkerAvailabilityStatus;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    /**
     * Seed 2 workers and 2 customers for local development and testing.
     */
    public function run(): void
    {
        $defaultZoneId = ServiceZone::query()->value('id');
        $password = Hash::make('password');

        $workers = [
            [
                'email' => 'worker1@maidora.local',
                'name' => 'Sita Gurung',
                'phone' => '+9779800000101',
                'worker_code' => 'WRK-0001',
            ],
            [
                'email' => 'worker2@maidora.local',
                'name' => 'Ramesh Thapa',
                'phone' => '+9779800000102',
                'worker_code' => 'WRK-0002',
            ],
        ];

        foreach ($workers as $workerData) {
            $user = User::query()->updateOrCreate(
                ['email' => $workerData['email']],
                [
                    'name' => $workerData['name'],
                    'phone' => $workerData['phone'],
                    'phone_verified_at' => now(),
                    'email_verified_at' => now(),
                    'password' => $password,
                    'status' => UserStatus::Active,
                ],
            );

            WorkerProfile::query()->updateOrCreate(
                ['user_id' => $user->id],
                [
                    'worker_code' => $workerData['worker_code'],
                    'display_name' => $workerData['name'],
                    'approval_status' => WorkerApprovalStatus::Approved,
                    'availability_status' => WorkerAvailabilityStatus::Online,
                    'home_zone_id' => $defaultZoneId,
                    'last_online_at' => now(),
                    'approved_at' => now(),
                ],
            );
        }

        $customers = [
            [
                'email' => 'customer1@maidora.local',
                'name' => 'Aarav Shrestha',
                'phone' => '+9779800000201',
            ],
            [
                'email' => 'customer2@maidora.local',
                'name' => 'Priya Adhikari',
                'phone' => '+9779800000202',
            ],
        ];

        foreach ($customers as $customerData) {
            $user = User::query()->updateOrCreate(
                ['email' => $customerData['email']],
                [
                    'name' => $customerData['name'],
                    'phone' => $customerData['phone'],
                    'phone_verified_at' => now(),
                    'email_verified_at' => now(),
                    'password' => $password,
                    'status' => UserStatus::Active,
                ],
            );

            CustomerProfile::query()->updateOrCreate(
                ['user_id' => $user->id],
                [
                    'display_name' => $customerData['name'],
                ],
            );
        }
    }
}
