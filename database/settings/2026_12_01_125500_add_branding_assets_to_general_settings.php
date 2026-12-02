<?php

use Spatie\LaravelSettings\Migrations\SettingsMigration;

return new class extends SettingsMigration
{
    public function up(): void
    {
        $this->migrator->add('general.light_logo', 'branding/light_logo.png');
        $this->migrator->add('general.dark_logo', 'branding/dark_logo.png');
        $this->migrator->add('general.favicon', 'branding/favicon.png');
    }
};
