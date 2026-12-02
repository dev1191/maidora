<?php

namespace App\Domain\Compensation\Actions;

use App\Domain\Compensation\Models\WorkerShift;
use App\Enums\ShiftStatus;
use Carbon\CarbonInterface;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class RecordShiftCheckInAction
{
    public function execute(
        WorkerShift $shift,
        ?float $latitude = null,
        ?float $longitude = null,
        ?CarbonInterface $checkInAt = null,
    ): WorkerShift {
        return DB::transaction(function () use ($shift, $latitude, $longitude, $checkInAt): WorkerShift {
            $locked = WorkerShift::query()
                ->whereKey($shift->id)
                ->lockForUpdate()
                ->firstOrFail();

            if ($locked->status !== ShiftStatus::Scheduled) {
                throw ValidationException::withMessages([
                    'shift' => 'Only scheduled shifts can be checked in.',
                ]);
            }

            $locked->update([
                'check_in_at' => ($checkInAt ?? now())->utc(),
                'check_in_latitude' => $latitude,
                'check_in_longitude' => $longitude,
                'status' => ShiftStatus::CheckedIn,
            ]);

            return $locked->fresh();
        });
    }
}
