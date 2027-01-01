<?php

namespace App\Settings;

use App\Settings\Casts\RawArrayCast;
use Spatie\LaravelSettings\Settings;

class WorkerSettings extends Settings
{
    public bool $onboarding_enabled;

    public bool $require_training;

    public bool $auto_approve_documents;

    public bool $auto_approve_clean_shifts = true;

    public int $missed_checkout_grace_minutes = 120;

    public int $checkout_reminder_minutes = 15;

    public int $location_freshness_seconds;

    public int $inactivity_offline_minutes;

    /** @var array<string, array<string, string>> */
    public array $default_working_hours = [
        'mon' => ['start' => '08:00', 'end' => '20:00'],
        'tue' => ['start' => '08:00', 'end' => '20:00'],
        'wed' => ['start' => '08:00', 'end' => '20:00'],
        'thu' => ['start' => '08:00', 'end' => '20:00'],
        'fri' => ['start' => '08:00', 'end' => '20:00'],
        'sat' => ['start' => '08:00', 'end' => '20:00'],
        'sun' => ['start' => '08:00', 'end' => '20:00'],
    ];

    public string $default_lunch_start = '13:00';

    public string $default_lunch_end = '14:00';

    /**
     * @return array<string, class-string>
     */
    public static function casts(): array
    {
        return [
            'default_working_hours' => RawArrayCast::class,
        ];
    }

    public static function group(): string
    {
        return 'worker';
    }
}
