<?php

namespace App\Settings;

use Spatie\LaravelSettings\Settings;

class PayoutSettings extends Settings
{
    public bool $payouts_enabled;

    public string $payout_mode;

    public string $payout_schedule;

    public ?int $payout_day_of_week;

    public string $minimum_payout_amount;

    public string $payout_currency;

    public string $default_payout_method;

    /**
     * @var array<int, string>
     */
    public array $allowed_payout_methods;

    public int $earning_hold_hours;

    public string $platform_payout_fee;

    public bool $automatic_payouts_enabled;

    public static function group(): string
    {
        return 'payout';
    }
}
