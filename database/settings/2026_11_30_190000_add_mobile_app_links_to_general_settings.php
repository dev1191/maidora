<?php

use Spatie\LaravelSettings\Migrations\SettingsMigration;

return new class extends SettingsMigration
{
    public function up(): void
    {
        $this->migrator->add('general.android_app_url', null);
        $this->migrator->add('general.ios_app_url', null);
    }
};
