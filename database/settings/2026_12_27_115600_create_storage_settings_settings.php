<?php

use Spatie\LaravelSettings\Migrations\SettingsMigration;

return new class extends SettingsMigration
{
    public function up(): void
    {
        $this->migrator->add('storage.driver', 'local');
        $this->migrator->add('storage.r2_account_id', '');
        $this->migrator->add('storage.r2_access_key_id', '');
        $this->migrator->add('storage.r2_secret_access_key', '');
        $this->migrator->add('storage.r2_bucket', '');
        $this->migrator->add('storage.r2_endpoint', '');
        $this->migrator->add('storage.r2_public_url', '');
        $this->migrator->add('storage.r2_use_path_style', false);
    }
};
