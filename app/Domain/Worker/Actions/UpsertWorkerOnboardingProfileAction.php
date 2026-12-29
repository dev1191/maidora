<?php

namespace App\Domain\Worker\Actions;

use App\Domain\Compensation\Models\WorkerCompensationPlan;
use App\Domain\Compensation\Models\WorkerCompensationPlanAssignment;
use App\Domain\Worker\Models\WorkerProfile;
use App\Enums\WorkerApprovalStatus;
use App\Enums\WorkerAvailabilityStatus;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class UpsertWorkerOnboardingProfileAction
{
    public function execute(User $user, string $displayName, ?int $homeZoneId = null): WorkerProfile
    {
        return DB::transaction(function () use ($user, $displayName, $homeZoneId): WorkerProfile {
            $user->update(['name' => $displayName]);

            /** @var WorkerProfile|null $existing */
            $existing = WorkerProfile::query()->where('user_id', $user->id)->lockForUpdate()->first();

            if ($existing !== null) {
                $existing->update([
                    'display_name' => $displayName,
                    'home_zone_id' => $homeZoneId ?? $existing->home_zone_id,
                ]);

                if (! WorkerCompensationPlanAssignment::query()->where('worker_profile_id', $existing->id)->exists()) {
                    $this->assignDefaultCompensationPlan($existing);
                }

                return $existing->refresh();
            }

            $worker = WorkerProfile::query()->create([
                'user_id' => $user->id,
                'worker_code' => $this->generateUniqueCode(),
                'display_name' => $displayName,
                'approval_status' => WorkerApprovalStatus::Pending,
                'availability_status' => WorkerAvailabilityStatus::Offline,
                'home_zone_id' => $homeZoneId,
            ]);

            $this->assignDefaultCompensationPlan($worker);

            return $worker;
        });
    }

    private function assignDefaultCompensationPlan(WorkerProfile $worker): void
    {
        $defaultPlan = WorkerCompensationPlan::query()
            ->where('active', true)
            ->whereRaw('LOWER(name) = ?', ['silver'])
            ->first()
            ?? WorkerCompensationPlan::query()
                ->where('active', true)
                ->orderBy('id')
                ->first();

        if ($defaultPlan === null) {
            return;
        }

        WorkerCompensationPlanAssignment::query()->firstOrCreate(
            [
                'worker_profile_id' => $worker->id,
                'compensation_plan_id' => $defaultPlan->id,
            ],
            [
                'effective_from' => now()->toDateString(),
                'notes' => 'Auto-assigned default plan on worker registration.',
            ],
        );
    }

    private function generateUniqueCode(): string
    {
        do {
            $code = 'WRK-'.strtoupper(Str::random(6));
        } while (WorkerProfile::query()->where('worker_code', $code)->exists());

        return $code;
    }
}
