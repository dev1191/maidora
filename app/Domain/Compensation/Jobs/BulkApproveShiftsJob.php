<?php

namespace App\Domain\Compensation\Jobs;

use App\Domain\Compensation\Actions\ApproveShiftAttendanceAction;
use App\Domain\Compensation\Models\WorkerShift;
use App\Enums\ShiftStatus;
use App\Models\User;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;

class BulkApproveShiftsJob implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    /**
     * @param  array<int, int>  $shiftIds
     */
    public function __construct(
        public readonly array $shiftIds,
        public readonly int $approverId,
    ) {}

    public function handle(ApproveShiftAttendanceAction $action): void
    {
        $approver = User::query()->find($this->approverId);
        if ($approver === null) {
            return;
        }

        WorkerShift::query()
            ->whereIn('id', $this->shiftIds)
            ->whereIn('status', [ShiftStatus::CheckedOut, ShiftStatus::CheckedIn])
            ->chunkById(200, function ($shifts) use ($action, $approver): void {
                foreach ($shifts as $shift) {
                    $action->execute(shift: $shift, approver: $approver, approved: true);
                }
            });
    }
}
