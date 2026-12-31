<?php

namespace App\Console\Commands;

use App\Domain\Booking\Models\Booking;
use App\Domain\Notification\Actions\SendUserPushAction;
use App\Enums\BookingStatus;
use App\Settings\BookingSettings;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Cache;

class SendBookingRemindersCommand extends Command
{
    protected $signature = 'bookings:send-reminders';

    protected $description = 'Send reminder push notifications to both customer and assigned worker before a scheduled booking starts.';

    public function handle(BookingSettings $settings, SendUserPushAction $pushAction): int
    {
        $now = now();
        $minutes = $settings->booking_reminder_minutes;
        $windowEnd = $now->copy()->addMinutes($minutes);
        $sent = 0;

        Booking::query()
            ->with(['customer', 'activeAssignment.worker.user'])
            ->whereIn('status', [BookingStatus::Assigned, BookingStatus::Accepted])
            ->whereNotNull('scheduled_start_at')
            ->where('scheduled_start_at', '>', $now)
            ->where('scheduled_start_at', '<=', $windowEnd)
            ->chunkById(100, function ($bookings) use ($pushAction, $minutes, &$sent): void {
                foreach ($bookings as $booking) {
                    if (! Cache::add("booking_reminder:{$booking->id}", true, now()->addHours(24))) {
                        continue;
                    }

                    $data = [
                        'type' => 'booking_reminder',
                        'booking_id' => (string) $booking->id,
                        'booking_number' => $booking->booking_number,
                    ];

                    if ($booking->customer !== null) {
                        try {
                            $pushAction->execute(
                                user: $booking->customer,
                                eventType: 'booking_reminder',
                                title: "Reminder: Booking #{$booking->booking_number}",
                                body: "Your booking starts in about {$minutes} minutes.",
                                data: $data,
                            );
                            $sent++;
                        } catch (\Throwable) {
                        }
                    }

                    $workerUser = $booking->activeAssignment?->worker?->user;
                    if ($workerUser !== null) {
                        try {
                            $pushAction->execute(
                                user: $workerUser,
                                eventType: 'booking_reminder',
                                title: "Upcoming Job #{$booking->booking_number}",
                                body: "Your scheduled job starts in about {$minutes} minutes.",
                                data: $data,
                            );
                            $sent++;
                        } catch (\Throwable) {
                        }
                    }
                }
            });

        $this->info("Sent {$sent} booking reminder push(es).");

        return self::SUCCESS;
    }
}
