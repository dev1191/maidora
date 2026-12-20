<?php

use Spatie\LaravelSettings\Migrations\SettingsMigration;

return new class extends SettingsMigration
{
    public function up(): void
    {
        if (! $this->migrator->exists('pricing.base_hourly_rate')) {
            $this->migrator->add('pricing.base_hourly_rate', '199.00');
        }
    }

    public function down(): void
    {
        if ($this->migrator->exists('pricing.base_hourly_rate')) {
            $this->migrator->delete('pricing.base_hourly_rate');
        }
    }
};
