<?php

namespace App\Domain\Compensation\Actions;

use App\Domain\Compensation\Models\WorkerEarningEntry;
use App\Domain\Compensation\Models\WorkerShift;
use App\Enums\ShiftStatus;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class ApproveShiftAttendanceAction
{
    public function __construct(
        private readonly CalculateShiftEarningsAction $calculateShiftEarnings,
    ) {}

    public function execute(
        WorkerShift $shift,
        User $approver,
        bool $approved = true,
        ?int $overrideEligibleMinutes = null,
        ?string $rejectionReason = null,
    ): WorkerShift {
        $updated = DB::transaction(function () use ($shift, $approver, $approved, $overrideEligibleMinutes, $rejectionReason): WorkerShift {
            $locked = WorkerShift::query()
                ->whereKey($shift->id)
                ->lockForUpdate()
                ->firstOrFail();

            if (! in_array($locked->status, [ShiftStatus::CheckedOut, ShiftStatus::CheckedIn], true)) {
                throw ValidationException::withMessages([
                    'shift' => 'Only checked-in or checked-out shifts can be reviewed.',
                ]);
            }

            if ($approved) {
                $locked->update([
                    'status' => ShiftStatus::Approved,
                    'eligible_minutes' => $overrideEligibleMinutes ?? $locked->eligible_minutes,
                    'approved_by' => $approver->id,
                    'approved_at' => now(),
                    'rejection_reason' => null,
                ]);
            } else {
                $locked->update([
                    'status' => ShiftStatus::Rejected,
                    'approved_by' => $approver->id,
                    'approved_at' => now(),
                    'rejection_reason' => $rejectionReason ?: 'Attendance rejected by operations.',
                ]);
            }

            return $locked->fresh();
        });

        if ($approved) {
            $this->calculateShiftEarnings->execute($updated);
        }

        return $updated;
    }

    public function entryForShift(WorkerShift $shift): ?WorkerEarningEntry
    {
        return WorkerEarningEntry::query()
            ->where('worker_shift_id', $shift->id)
            ->first();
    }
}
