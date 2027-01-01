<?php

namespace App\Console\Commands;

use App\Domain\Compensation\Actions\RecordShiftCheckOutAction;
use App\Domain\Compensation\Models\WorkerShift;
use App\Enums\ShiftStatus;
use App\Settings\WorkerSettings;
use Illuminate\Console\Command;

class AutoCloseMissedShiftsCommand extends Command
{
    protected $signature = 'shifts:auto-close-missed';

    protected $description = 'Auto-close shifts with missed check-outs capped at scheduled_end_at and flag them for review.';

    public function handle(WorkerSettings $settings, RecordShiftCheckOutAction $checkOutAction): int
    {
        $cutoff = now()->subMinutes($settings->missed_checkout_grace_minutes);

        $shifts = WorkerShift::query()
            ->where('status', ShiftStatus::CheckedIn)
            ->whereNotNull('check_in_at')
            ->whereNull('check_out_at')
            ->where('scheduled_end_at', '<=', $cutoff)
            ->get();

        $closed = 0;

        foreach ($shifts as $shift) {
            $checkOutAt = $shift->scheduled_end_at->gt($shift->check_in_at)
                ? $shift->scheduled_end_at
                : $shift->check_in_at;

            $checkOutAction->execute(
                shift: $shift,
                checkOutAt: $checkOutAt,
                autoApprove: false,
            );

            $shift->update([
                'meta' => array_merge($shift->meta ?? [], [
                    'auto_closed' => true,
                    'reason' => 'missed_checkout',
                    'needs_review' => true,
                ]),
            ]);

            $closed++;
        }

        $this->info("Auto-closed {$closed} missed shift(s).");

        return self::SUCCESS;
    }
}
