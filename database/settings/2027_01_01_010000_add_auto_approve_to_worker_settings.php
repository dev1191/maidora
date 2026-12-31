<?php

use Spatie\LaravelSettings\Migrations\SettingsMigration;

return new class extends SettingsMigration
{
    public function up(): void
    {
        if (! $this->migrator->exists('worker.auto_approve_clean_shifts')) {
            $this->migrator->add('worker.auto_approve_clean_shifts', true);
        }

        if (! $this->migrator->exists('worker.missed_checkout_grace_minutes')) {
            $this->migrator->add('worker.missed_checkout_grace_minutes', 120);
        }

        if (! $this->migrator->exists('worker.checkout_reminder_minutes')) {
            $this->migrator->add('worker.checkout_reminder_minutes', 15);
        }
    }

    public function down(): void
    {
        foreach ([
            'worker.auto_approve_clean_shifts',
            'worker.missed_checkout_grace_minutes',
            'worker.checkout_reminder_minutes',
        ] as $key) {
            if ($this->migrator->exists($key)) {
                $this->migrator->delete($key);
            }
        }
    }
};
