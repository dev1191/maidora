<?php

namespace App\Settings;

use App\Enums\DateFormat;
use App\Enums\TimeFormat;
use Spatie\LaravelSettings\Settings;

class GeneralSettings extends Settings
{
    public string $platform_name;

    public string $tagline;

    public string $support_email;

    public string $support_phone;

    public string $default_timezone;

    public string $default_currency;

    /**
     * Where the currency symbol is rendered relative to the amount.
     */
    public string $currency_position = 'left';

    /**
     * Decimal separator used when formatting currency amounts.
     */
    public string $currency_decimal_separator = 'dot';

    public string $date_format = DateFormat::Iso->value;

    public string $time_format = TimeFormat::Hour12->value;

    public bool $maintenance_mode;

    public string $maintenance_text = '';

    /**
     * Maximum inclusive date range (in days) for earnings queries.
     */
    public int $max_earnings_date_range_days = 90;

    public int $grace_time_minutes = 10;

    public int $on_time_bonus_minor = 5000;

    public int $late_penalty_minor = 5000;

    public int $absent_penalty_minor = 20000;

    public int $late_cancel_fee_minor = 5000;

    public int $door_wait_minutes = 10;

    public ?string $android_app_url = null;

    public ?string $ios_app_url = null;

    public ?string $light_logo = null;

    public ?string $dark_logo = null;

    public ?string $favicon = null;

    public static function group(): string
    {
        return 'general';
    }
}
