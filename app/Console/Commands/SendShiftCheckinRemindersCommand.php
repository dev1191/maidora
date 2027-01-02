<?php

declare(strict_types=1);

namespace App\Console\Commands;

use App\Domain\Compensation\Models\WorkerShift;
use App\Domain\Notification\Jobs\SendShiftCheckinReminderBatchJob;
use App\Domain\Worker\Models\WorkerProfile;
use App\Enums\ShiftStatus;
use App\Settings\GeneralSettings;
use App\Settings\WorkerSettings;
use Illuminate\Console\Command;
use Illuminate\Support\Carbon;

class SendShiftCheckinRemindersCommand extends Command
{
    protected $signature = 'shifts:send-checkin-reminders {--minutes=15 : Notify workers whose shift starts within this many minutes}';

    protected $description = 'Queue push reminders for workers whose shift is starting soon and who have not checked in.';

    public function handle(
        WorkerSettings $workerSettings,
        GeneralSettings $generalSettings,
    ): int {
        $minutes = max(1, (int) $this->option('minutes'));
        $windowStart = now();
        $windowEnd = now()->addMinutes($minutes);
        $queuedBatches = 0;

        // 1. Pre-created scheduled shifts starting soon (chunked & queued).
        WorkerShift::query()
            ->select(['id', 'worker_profile_id', 'shift_date'])
            ->where('status', ShiftStatus::Scheduled)
            ->whereNull('check_in_at')
            ->whereBetween('scheduled_start_at', [$windowStart, $windowEnd])
            ->chunkById(500, function ($shifts) use (&$queuedBatches): void {
                $workerIds = $shifts->pluck('worker_profile_id')->unique()->values()->all();
                $dateKey = $shifts->first()?->shift_date?->toDateString() ?? now()->toDateString();
                if ($workerIds !== []) {
                    SendShiftCheckinReminderBatchJob::dispatch($workerIds, $dateKey);
                    $queuedBatches++;
                }
            });

        // 2. Fallback: active workers using default_working_hours when no WorkerShift exists today (chunked & queued).
        $tz = $generalSettings->default_timezone ?: config('app.timezone', 'UTC');
        $localNow = now()->setTimezone($tz);
        $dayKey = strtolower($localNow->format('D'));
        $dayHours = $workerSettings->default_working_hours[$dayKey] ?? null;

        if (is_array($dayHours) && ! empty($dayHours['start'])) {
            $scheduledLocal = Carbon::parse($localNow->toDateString().' '.$dayHours['start'], $tz);
            $scheduledUtc = $scheduledLocal->copy()->utc();

            if ($scheduledUtc->betweenIncluded($windowStart, $windowEnd)) {
                $today = $localNow->toDateString();

                WorkerProfile::query()
                    ->select(['id'])
                    ->where('status', 'active')
                    ->whereDoesntHave('shifts', fn ($q) => $q->whereDate('shift_date', $today))
                    ->chunkById(500, function ($workers) use ($today, &$queuedBatches): void {
                        $workerIds = $workers->pluck('id')->all();
                        if ($workerIds !== []) {
                            SendShiftCheckinReminderBatchJob::dispatch($workerIds, $today);
                            $queuedBatches++;
                        }
                    });
            }
        }

        $this->info("Queued {$queuedBatches} shift check-in reminder batch(es).");

        return self::SUCCESS;
    }
}
