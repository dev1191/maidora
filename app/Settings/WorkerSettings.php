<?php

namespace App\Settings;

use Spatie\LaravelSettings\Settings;

class WorkerSettings extends Settings
{
    public bool $onboarding_enabled;

    public bool $require_training;

    public bool $auto_approve_documents;

    public int $location_freshness_seconds;

    public int $inactivity_offline_minutes;

    public static function group(): string
    {
        return 'worker';
    }
}
