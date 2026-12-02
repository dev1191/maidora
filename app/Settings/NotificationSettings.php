<?php

namespace App\Settings;

use Spatie\LaravelSettings\Settings;

class NotificationSettings extends Settings
{
    public bool $push_enabled;

    public bool $sms_enabled;

    public bool $realtime_enabled;

    public bool $sms_fallback_for_offers;

    public static function group(): string
    {
        return 'notifications';
    }
}
