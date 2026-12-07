<?php

namespace Database\Seeders;

use App\Domain\Compensation\Models\WorkerCompensationPlan;
use App\Domain\Compensation\Models\WorkerShift;
use App\Domain\Worker\Models\WorkerProfile;
use App\Enums\ShiftStatus;
use Illuminate\Database\Seeder;

class WorkerShiftSeeder extends Seeder
{
    public function run(): void
    {
        $silverPlanId = WorkerCompensationPlan::query()->where('code', 'SILVER')->value('id');
        $workers = WorkerProfile::query()->get();

        foreach ($workers as $worker) {
            foreach ([2, 1] as $daysAgo) {
                $date = now()->subDays($daysAgo)->toDateString();
                $start = now()->subDays($daysAgo)->setTime(9, 0);
                $end = now()->subDays($daysAgo)->setTime(17, 0);

                WorkerShift::query()->updateOrCreate(
                    [
                        'worker_profile_id' => $worker->id,
                        'shift_date' => $date,
                    ],
                    [
                        'zone_id' => $worker->home_zone_id,
                        'compensation_plan_id' => $silverPlanId,
                        'scheduled_start_at' => $start,
                        'scheduled_end_at' => $end,
                        'check_in_at' => $start->copy()->addMinutes(2),
                        'check_out_at' => $end->copy()->addMinutes(5),
                        'eligible_minutes' => 480,
                        'status' => ShiftStatus::Approved->value,
                        'approved_at' => $end->copy()->addHour(),
                    ],
                );
            }

            $today = now()->toDateString();
            $todayStart = now()->setTime(9, 0);
            $todayEnd = now()->setTime(17, 0);

            WorkerShift::query()->updateOrCreate(
                [
                    'worker_profile_id' => $worker->id,
                    'shift_date' => $today,
                ],
                [
                    'zone_id' => $worker->home_zone_id,
                    'compensation_plan_id' => $silverPlanId,
                    'scheduled_start_at' => $todayStart,
                    'scheduled_end_at' => $todayEnd,
                    'check_in_at' => $todayStart->copy()->addMinutes(1),
                    'eligible_minutes' => 0,
                    'status' => ShiftStatus::CheckedIn->value,
                ],
            );
        }
    }
}
