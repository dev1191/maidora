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
                'description' => 'Starter tier with guaranteed shift base pay plus per-booking bonus.',
                'pay_model' => CompensationModel::Hybrid->value,
                'currency' => 'INR',
                'hourly_rate_minor' => 6000,
                'per_booking_flat_minor' => 3000,
                'per_booking_percent_bps' => 1000,
                'per_shift_flat_minor' => 5000,
                'overtime_multiplier_bps' => 50000,
                'rules' => ['block_hours' => 10, 'block_payout_inr' => 550, 'rating_bonus_threshold' => 7],
                'active' => true,
                'tier_rank' => 1,
                'min_bookings_30d' => 0,
                'min_rating' => null,
            ],
            [
                'code' => 'GOLD',
                'name' => 'Gold',
                'description' => 'Higher hourly rate and booking bonus for consistent top-rated workers.',
                'pay_model' => CompensationModel::Hybrid->value,
                'currency' => 'INR',
                'hourly_rate_minor' => 7000,
                'per_booking_flat_minor' => 7000,
                'per_booking_percent_bps' => 7000,
                'per_shift_flat_minor' => 7000,
                'overtime_multiplier_bps' => 10000,
                'rules' => ['block_hours' => 10, 'block_payout_inr' => 650, 'rating_bonus_threshold' => 7],
                'active' => true,
                'tier_rank' => 2,
                'min_bookings_30d' => 40,
                'min_rating' => 4.30,
            ],
            [
                'code' => 'DIAMOND',
                'name' => 'Diamond',
                'description' => 'Top tier with maximum hourly pay, shift bonus, and priority dispatch.',
                'pay_model' => CompensationModel::Hybrid->value,
                'currency' => 'INR',
                'hourly_rate_minor' => 10000,
                'per_booking_flat_minor' => 10000,
                'per_booking_percent_bps' => 1000,
                'per_shift_flat_minor' => 12000,
                'overtime_multiplier_bps' => 12000,
                'rules' => ['block_hours' => 10, 'block_payout_inr' => 750, 'rating_bonus_threshold' => 7],
                'active' => true,
                'tier_rank' => 3,
                'min_bookings_30d' => 80,
                'min_rating' => 4.70,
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
