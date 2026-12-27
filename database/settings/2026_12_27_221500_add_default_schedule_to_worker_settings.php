<?php

use Spatie\LaravelSettings\Migrations\SettingsMigration;

return new class extends SettingsMigration
{
    public function up(): void
    {
        $defaults = [
            'worker.default_working_hours' => [
                'mon' => ['start' => '08:00', 'end' => '20:00'],
                'tue' => ['start' => '08:00', 'end' => '20:00'],
                'wed' => ['start' => '08:00', 'end' => '20:00'],
                'thu' => ['start' => '08:00', 'end' => '20:00'],
                'fri' => ['start' => '08:00', 'end' => '20:00'],
                'sat' => ['start' => '08:00', 'end' => '20:00'],
                'sun' => ['start' => '08:00', 'end' => '20:00'],
            ],
            'worker.default_lunch_start' => '13:00',
            'worker.default_lunch_end' => '14:00',
        ];

        foreach ($defaults as $key => $value) {
            if (! $this->migrator->exists($key)) {
                $this->migrator->add($key, $value);
            }
        }
    }
};
