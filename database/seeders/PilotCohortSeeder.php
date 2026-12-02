<?php

namespace Database\Seeders;

use App\Domain\Catalog\Models\Service;
use App\Domain\Compensation\Models\PayoutPolicy;
use App\Domain\Compensation\Models\WorkerCompensationPlan;
use App\Domain\Compensation\Models\WorkerCompensationPlanAssignment;
use App\Domain\Compensation\Models\WorkerPayoutAccount;
use App\Domain\Worker\Models\WorkerProfile;
use App\Domain\Worker\Models\WorkerService;
use App\Domain\Zone\Models\ServiceZone;
use App\Enums\CompensationModel;
use App\Enums\PayoutAccountVerificationStatus;
use App\Enums\PayoutMethod;
use App\Enums\PayoutMode;
use App\Enums\PayoutSchedule;
use App\Enums\UserStatus;
use App\Enums\WorkerApprovalStatus;
use App\Enums\WorkerAvailabilityStatus;
use App\Enums\WorkerServiceEligibilityStatus;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class PilotCohortSeeder extends Seeder
{
    public function run(): void
    {
        $zone = ServiceZone::query()->firstOrCreate(
            ['code' => 'KTM-CENTRAL'],
            [
                'name' => 'Kathmandu Central',
                'active' => true,
                'center_latitude' => 27.7172000,
                'center_longitude' => 85.3240000,
                'dispatch_radius_km' => 8.00,
                'timezone' => 'Asia/Kathmandu',
            ],
        );

        $plan = WorkerCompensationPlan::query()->updateOrCreate(
            ['code' => 'PILOT_HYBRID'],
            [
                'name' => 'Pilot Cohort Hybrid Plan',
                'pay_model' => CompensationModel::Hybrid,
                'currency' => 'NPR',
                'hourly_rate_minor' => 25000,
                'per_booking_flat_minor' => 15000,
                'per_booking_percent_bps' => 1000,
                'per_shift_flat_minor' => 40000,
                'overtime_multiplier_bps' => 12500,
                'active' => true,
            ],
        );

        PayoutPolicy::query()->updateOrCreate(
            ['zone_id' => $zone->id, 'name' => 'Pilot Weekly Settlement'],
            [
                'payout_mode' => PayoutMode::Manual,
                'payout_schedule' => PayoutSchedule::Weekly,
                'minimum_payout_minor' => 50000,
                'hold_days' => 1,
                'require_verified_account' => true,
                'currency' => 'NPR',
                'active' => true,
            ],
        );

        $services = Service::query()->where('active', true)->pluck('id');
        $password = Hash::make('password');

        for ($i = 1; $i <= 5; $i++) {
            $user = User::query()->updateOrCreate(
                ['email' => "pilot-worker-{$i}@maidora.local"],
                [
                    'name' => "Pilot Specialist {$i}",
                    'phone' => sprintf('+97798000003%02d', $i),
                    'phone_verified_at' => now(),
                    'email_verified_at' => now(),
                    'password' => $password,
                    'status' => UserStatus::Active,
                ],
            );

            $worker = WorkerProfile::query()->updateOrCreate(
                ['user_id' => $user->id],
                [
                    'worker_code' => sprintf('PLT-%04d', $i),
                    'display_name' => "Pilot Specialist {$i}",
                    'approval_status' => WorkerApprovalStatus::Approved,
                    'availability_status' => WorkerAvailabilityStatus::Online,
                    'home_zone_id' => $zone->id,
                    'current_latitude' => 27.7172 + ($i * 0.001),
                    'current_longitude' => 85.3240 + ($i * 0.001),
                    'location_accuracy_m' => 15,
                    'location_updated_at' => now(),
                    'last_online_at' => now(),
                    'approved_at' => now(),
                ],
            );

            foreach ($services as $serviceId) {
                WorkerService::query()->updateOrCreate(
                    [
                        'worker_id' => $worker->id,
                        'service_id' => $serviceId,
                    ],
                    [
                        'eligibility_status' => WorkerServiceEligibilityStatus::Approved,
                        'approved_at' => now(),
                    ],
                );
            }

            WorkerPayoutAccount::query()->updateOrCreate(
                ['worker_profile_id' => $worker->id, 'account_last4' => sprintf('90%02d', $i)],
                [
                    'method' => PayoutMethod::BankTransfer,
                    'provider_code' => 'NIBL',
                    'account_label' => 'Pilot Settlement Account',
                    'account_identifier_encrypted' => sprintf('0019800090%02d', $i),
                    'holder_name' => "Pilot Specialist {$i}",
                    'verification_status' => PayoutAccountVerificationStatus::Verified,
                    'verified_at' => now(),
                    'is_default' => true,
                    'active' => true,
                ],
            );

            if (! WorkerCompensationPlanAssignment::query()->where('worker_profile_id', $worker->id)->exists()) {
                WorkerCompensationPlanAssignment::query()->create([
                    'worker_profile_id' => $worker->id,
                    'compensation_plan_id' => $plan->id,
                    'effective_from' => now()->toDateString(),
                    'notes' => 'Pilot cohort assignment',
                ]);
            }
        }
    }
}
