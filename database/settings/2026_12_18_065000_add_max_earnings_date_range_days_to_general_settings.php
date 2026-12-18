<?php

use Spatie\LaravelSettings\Migrations\SettingsMigration;

return new class extends SettingsMigration
{
    public function up(): void
    {
        $this->migrator->add('general.max_earnings_date_range_days', 90);
    }

    public function down(): void
    {
        $this->migrator->delete('general.max_earnings_date_range_days');
    }
};
