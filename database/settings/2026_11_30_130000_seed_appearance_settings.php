<?php

use Spatie\LaravelSettings\Migrations\SettingsMigration;

return new class extends SettingsMigration
{
    public function up(): void
    {
        $this->migrator->add('appearance.primary_color', '#FF4081');
        $this->migrator->add('appearance.secondary_color', '#ded9e3');
        $this->migrator->add('appearance.radius', '0.625rem');
        $this->migrator->add('appearance.theme', 'light');
    }
};
