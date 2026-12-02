<?php

use App\Enums\DateFormat;
use App\Enums\TimeFormat;
use Spatie\LaravelSettings\Migrations\SettingsMigration;

return new class extends SettingsMigration
{
    public function up(): void
    {
        $this->migrator->add('general.date_format', DateFormat::Iso->value);
        $this->migrator->add('general.time_format', TimeFormat::Hour12->value);
    }

    public function down(): void
    {
        $this->migrator->delete('general.date_format');
        $this->migrator->delete('general.time_format');
    }
};
