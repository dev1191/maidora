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

    public string $date_format = DateFormat::Iso->value;

    public string $time_format = TimeFormat::Hour12->value;

    public bool $maintenance_mode;

    /**
     * Maximum inclusive date range (in days) for earnings queries.
     */
    public int $max_earnings_date_range_days = 90;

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
