<?php

namespace App\Console\Commands;

use App\Domain\Compensation\Models\WorkerShift;
use App\Domain\Notification\Actions\SendUserPushAction;
use App\Enums\ShiftStatus;
use App\Settings\WorkerSettings;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Cache;

class SendShiftCheckoutRemindersCommand extends Command
{
    protected $signature = 'shifts:send-checkout-reminders';

    protected $description = 'Send push reminders to workers who forgot to check out after their shift ended.';

    public function handle(WorkerSettings $settings, SendUserPushAction $pushAction): int
    {
        $cutoff = now()->subMinutes($settings->checkout_reminder_minutes);

        $shifts = WorkerShift::query()
            ->with('worker.user')
            ->where('status', ShiftStatus::CheckedIn)
            ->whereNotNull('check_in_at')
            ->whereNull('check_out_at')
            ->where('scheduled_end_at', '<=', $cutoff)
            ->get();

        $sent = 0;

        foreach ($shifts as $shift) {
            $user = $shift->worker?->user;
            if ($user === null) {
                continue;
            }

            if (! Cache::add("shift_checkout_reminder:{$shift->id}", true, now()->addHours(24))) {
                continue;
            }

            try {
                $pushAction->execute(
                    user: $user,
                    eventType: 'shift_checkout_reminder',
                    title: 'Shift Ended — Check Out',
                    body: 'Your scheduled shift has ended. Please open the app and check out.',
                    data: [
                        'type' => 'shift_checkout_reminder',
                        'shift_id' => (string) $shift->id,
                    ],
                );
                $sent++;
            } catch (\Throwable) {
                // Continue reminding remaining workers if one push fails.
            }
        }

        $this->info("Sent {$sent} shift check-out reminder(s).");

        return self::SUCCESS;
    }
}
