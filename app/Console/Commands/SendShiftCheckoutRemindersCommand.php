<?php

declare(strict_types=1);

namespace App\Console\Commands;

use App\Domain\Compensation\Models\WorkerShift;
use App\Domain\Notification\Jobs\SendShiftCheckoutReminderBatchJob;
use App\Enums\ShiftStatus;
use App\Settings\WorkerSettings;
use Illuminate\Console\Command;

class SendShiftCheckoutRemindersCommand extends Command
{
    protected $signature = 'shifts:send-checkout-reminders';

    protected $description = 'Queue push reminders for workers who forgot to check out after their shift ended.';

    public function handle(WorkerSettings $settings): int
    {
        $cutoff = now()->subMinutes($settings->checkout_reminder_minutes);
        $queuedBatches = 0;

        WorkerShift::query()
            ->select(['id'])
            ->where('status', ShiftStatus::CheckedIn)
            ->whereNotNull('check_in_at')
            ->whereNull('check_out_at')
            ->where('scheduled_end_at', '<=', $cutoff)
            ->chunkById(500, function ($shifts) use (&$queuedBatches): void {
                $shiftIds = $shifts->pluck('id')->all();
                if ($shiftIds !== []) {
                    SendShiftCheckoutReminderBatchJob::dispatch($shiftIds);
                    $queuedBatches++;
                }
            });

        $this->info("Queued {$queuedBatches} shift check-out reminder batch(es).");

        return self::SUCCESS;
    }
}
