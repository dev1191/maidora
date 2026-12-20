<?php

namespace App\Settings;

use Spatie\LaravelSettings\Settings;

class PricingSettings extends Settings
{
    public string $tax_label;

    public string $default_tax_mode;

    public string $default_tax_rate;

    public string $platform_fee_type;

    public string $platform_fee_amount;

    public string $cancellation_fee_amount;

    public string $rounding_mode;

    public string $minimum_booking_amount;

    public string $base_hourly_rate = '99.00';

    /** @var list<int> */
    public array $allowed_durations = [60, 90, 120, 180];

    public bool $surge_pricing_enabled;

    public string $max_surge_multiplier;

    public bool $allow_coupon_stacking;

    public static function group(): string
    {
        return 'pricing';
    }
}
