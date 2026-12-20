<?php

use Spatie\LaravelSettings\Migrations\SettingsMigration;

return new class extends SettingsMigration
{
    public function up(): void
    {
        if (! $this->migrator->exists('pricing.allowed_durations')) {
            $this->migrator->add('pricing.allowed_durations', [60, 90, 120, 180]);
        }
    }

    public function down(): void
    {
        if ($this->migrator->exists('pricing.allowed_durations')) {
            $this->migrator->delete('pricing.allowed_durations');
        }
    }
};
