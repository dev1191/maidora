<?php

namespace App\Settings;

use Spatie\LaravelSettings\Settings;

class BookingSettings extends Settings
{
    public int $min_lead_time_minutes;

    public int $cancellation_cutoff_minutes;

    public int $reschedule_cutoff_minutes;

    public int $offer_expiry_seconds;

    public int $max_dispatch_rounds;

    public int $quote_expiry_minutes;

    public int $scheduled_dispatch_lead_minutes = 120;

    public int $booking_reminder_minutes = 30;

    public static function group(): string
    {
        return 'booking';
    }
}
