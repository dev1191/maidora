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

    public static function group(): string
    {
        return 'booking';
    }
}
