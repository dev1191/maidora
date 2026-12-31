<?php

namespace App\Console\Commands;

use App\Domain\Booking\Models\Booking;
use App\Domain\Dispatch\Actions\StartDispatchAction;
use App\Enums\BookingStatus;
use App\Enums\BookingType;
use App\Settings\BookingSettings;
use Illuminate\Console\Command;

class DispatchUpcomingScheduledBookingsCommand extends Command
{
    protected $signature = 'bookings:dispatch-upcoming';

    protected $description = 'Dispatch pending scheduled bookings that have entered the configured lead-time window.';

    public function handle(BookingSettings $settings, StartDispatchAction $startDispatch): int
    {
        $now = now();
        $windowEnd = $now->copy()->addMinutes($settings->scheduled_dispatch_lead_minutes);
        $dispatched = 0;

        Booking::query()
            ->where('booking_type', BookingType::Scheduled)
            ->where('status', BookingStatus::Pending)
            ->whereNotNull('scheduled_start_at')
            ->where('scheduled_start_at', '>', $now)
            ->where('scheduled_start_at', '<=', $windowEnd)
            ->chunkById(100, function ($bookings) use ($startDispatch, &$dispatched): void {
                foreach ($bookings as $booking) {
                    $startDispatch->execute($booking, 'system');
                    $dispatched++;
                }
            });

        $this->info("Dispatched {$dispatched} upcoming scheduled booking(s).");

        return self::SUCCESS;
    }
}
