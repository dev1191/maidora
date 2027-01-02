<?php

use App\Domain\Compensation\Jobs\BackfillMissingBookingEarningsJob;
use App\Domain\Identity\Models\OtpChallenge;
use App\Models\ScheduledTaskRun;
use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schedule;
use Illuminate\Support\Facades\Storage;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');

Schedule::job(new BackfillMissingBookingEarningsJob)
    ->daily()
    ->at('02:00')
    ->name('backfill-missing-booking-earnings');

Schedule::call(function (): void {
    OtpChallenge::query()
        ->where('expires_at', '<', now()->subDays(7))
        ->delete();

    DB::table('notifications')
        ->whereNotNull('read_at')
        ->where('read_at', '<', now()->subDays(90))
        ->delete();

    ScheduledTaskRun::query()
        ->where('started_at', '<', now()->subDays(30))
        ->delete();

    $disk = Storage::disk('public');
    foreach ($disk->files('exports') as $file) {
        if ($disk->lastModified($file) < now()->subHours(24)->getTimestamp()) {
            $disk->delete($file);
        }
    }
})->daily()->name('prune-expired-records');

Schedule::command('backup:clean')->daily()->at('01:00');
Schedule::command('backup:run')->daily()->at('01:30');
Schedule::command('exchange-rates:sync')->daily()->at('03:00');
Schedule::command('shifts:send-checkin-reminders')->everyFiveMinutes();
Schedule::command('shifts:send-checkout-reminders')->everyFifteenMinutes();
Schedule::command('shifts:auto-close-missed')->hourly();
Schedule::command('workers:evaluate-tiers')->monthlyOn(1, '03:00');
Schedule::command('bookings:dispatch-upcoming')->everyFiveMinutes();
Schedule::command('bookings:send-reminders')->everyMinute()->withoutOverlapping();
