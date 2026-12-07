<?php

namespace Database\Seeders;

use App\Domain\Compensation\Models\WorkerCompensationPlan;
use App\Enums\CompensationModel;
use Illuminate\Database\Seeder;

class WorkerCompensationPlanSeeder extends Seeder
{
    public function run(): void
    {
        $plans = [
            [
                'code' => 'SILVER',
                'name' => 'Silver',
                'pay_model' => CompensationModel::Hourly->value,
                'currency' => 'INR',
                'hourly_rate_minor' => 5500,
                'per_booking_flat_minor' => 0,
                'per_booking_percent_bps' => 0,
                'per_shift_flat_minor' => 0,
                'overtime_multiplier_bps' => 10000,
                'rules' => ['block_hours' => 10, 'block_payout_inr' => 550, 'rating_bonus_threshold' => 7],
                'active' => true,
            ],
            [
                'code' => 'GOLD',
                'name' => 'Gold',
                'pay_model' => CompensationModel::Hourly->value,
                'currency' => 'INR',
                'hourly_rate_minor' => 6500,
                'per_booking_flat_minor' => 0,
                'per_booking_percent_bps' => 0,
                'per_shift_flat_minor' => 0,
                'overtime_multiplier_bps' => 10000,
                'rules' => ['block_hours' => 10, 'block_payout_inr' => 650, 'rating_bonus_threshold' => 7],
                'active' => true,
            ],
            [
                'code' => 'DIAMOND',
                'name' => 'Diamond',
                'pay_model' => CompensationModel::Hourly->value,
                'currency' => 'INR',
                'hourly_rate_minor' => 7500,
                'per_booking_flat_minor' => 0,
                'per_booking_percent_bps' => 0,
                'per_shift_flat_minor' => 0,
                'overtime_multiplier_bps' => 10000,
                'rules' => ['block_hours' => 10, 'block_payout_inr' => 750, 'rating_bonus_threshold' => 7],
                'active' => true,
            ],
        ];

        foreach ($plans as $plan) {
            WorkerCompensationPlan::query()->updateOrCreate(
                ['code' => $plan['code']],
                $plan,
            );
        }
    }
}
