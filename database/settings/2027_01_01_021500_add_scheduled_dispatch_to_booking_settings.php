<?php

use Spatie\LaravelSettings\Migrations\SettingsMigration;

return new class extends SettingsMigration
{
    public function up(): void
    {
        if (! $this->migrator->exists('booking.scheduled_dispatch_lead_minutes')) {
            $this->migrator->add('booking.scheduled_dispatch_lead_minutes', 120);
        }

        if (! $this->migrator->exists('booking.booking_reminder_minutes')) {
            $this->migrator->add('booking.booking_reminder_minutes', 30);
        }
    }

    public function down(): void
    {
        foreach ([
            'booking.scheduled_dispatch_lead_minutes',
            'booking.booking_reminder_minutes',
        ] as $key) {
            if ($this->migrator->exists($key)) {
                $this->migrator->delete($key);
            }
        }
    }
};
