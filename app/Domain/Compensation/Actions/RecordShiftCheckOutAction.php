<?php

namespace App\Domain\Compensation\Actions;

use App\Domain\Compensation\Models\WorkerShift;
use App\Enums\ShiftStatus;
use App\Models\User;
use App\Settings\WorkerSettings;
use Carbon\CarbonInterface;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class RecordShiftCheckOutAction
{
    public function execute(
        WorkerShift $shift,
        ?float $latitude = null,
        ?float $longitude = null,
        ?CarbonInterface $checkOutAt = null,
        bool $autoApprove = true,
    ): WorkerShift {
        $checkedOut = DB::transaction(function () use ($shift, $latitude, $longitude, $checkOutAt): WorkerShift {
            $locked = WorkerShift::query()
                ->with('zone')
                ->whereKey($shift->id)
                ->lockForUpdate()
                ->firstOrFail();

            if ($locked->status !== ShiftStatus::CheckedIn || $locked->check_in_at === null) {
                throw ValidationException::withMessages([
                    'shift' => 'Shift must be checked in before checking out.',
                ]);
            }

            $actualOut = ($checkOutAt ?? now())->utc();
            if ($actualOut->lt($locked->check_in_at)) {
                throw ValidationException::withMessages([
                    'check_out_at' => 'Check-out time cannot be earlier than check-in time.',
                ]);
            }

            $eligibleMinutes = $this->calculateEligibleMinutes($locked, $actualOut);

            $locked->update([
                'check_out_at' => $actualOut,
                'check_out_latitude' => $latitude,
                'check_out_longitude' => $longitude,
                'eligible_minutes' => $eligibleMinutes,
                'status' => ShiftStatus::CheckedOut,
            ]);

            return $locked->fresh();
        });

        if ($autoApprove && $checkedOut->eligible_minutes > 0 && app(WorkerSettings::class)->auto_approve_clean_shifts) {
            $systemApprover = User::query()->orderBy('id')->first();
            if ($systemApprover !== null) {
                app(ApproveShiftAttendanceAction::class)->execute(
                    shift: $checkedOut,
                    approver: $systemApprover,
                    approved: true,
                );

                return $checkedOut->fresh();
            }
        }

        return $checkedOut;
    }

    /**
     * Computes server-side eligible minutes applying the timezone-aware midnight rule:
     * any time beyond local midnight of the shift's check-in date (or scheduled end) is capped
     * to the shift-date's local 23:59:59 boundary unless scheduled_end_at extends further.
     */
    private function calculateEligibleMinutes(WorkerShift $shift, CarbonInterface $checkOutUtc): int
    {
        $timezone = $shift->zone?->timezone ?: 'Asia/Kathmandu';
        $localStart = $shift->check_in_at->copy()->setTimezone($timezone);
        $localEnd = $checkOutUtc->copy()->setTimezone($timezone);

        $localMidnight = $localStart->copy()->endOfDay();
        $scheduledEndLocal = $shift->scheduled_end_at->copy()->setTimezone($timezone);

        // Cap at the stricter of local end-of-day (midnight rule) or scheduled end if scheduled within the same day
        $effectiveCap = $scheduledEndLocal->lte($localMidnight)
            ? $scheduledEndLocal
            : $localMidnight;

        $cappedEnd = $localEnd->gt($effectiveCap) ? $effectiveCap : $localEnd;

        if ($cappedEnd->lte($localStart)) {
            return 0;
        }

        return (int) $localStart->diffInMinutes($cappedEnd);
    }
}
