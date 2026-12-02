<?php

namespace App\Settings;

use Spatie\LaravelSettings\Settings;

class PricingSettings extends Settings
{
    public string $default_tax_mode;

    public string $default_tax_rate;

    public string $platform_fee_amount;

    public string $rounding_mode;

    public string $minimum_booking_amount;

    public static function group(): string
    {
        return 'pricing';
    }
}
