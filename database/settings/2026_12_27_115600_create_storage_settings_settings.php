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

        $this->migrator->add('storage.s3_access_key_id', '');
        $this->migrator->add('storage.s3_secret_access_key', '');
        $this->migrator->add('storage.s3_region', 'us-east-1');
        $this->migrator->add('storage.s3_bucket', '');
        $this->migrator->add('storage.s3_endpoint', '');
        $this->migrator->add('storage.s3_public_url', '');
        $this->migrator->add('storage.s3_use_path_style', false);

        $this->migrator->add('storage.do_access_key_id', '');
        $this->migrator->add('storage.do_secret_access_key', '');
        $this->migrator->add('storage.do_region', 'nyc3');
        $this->migrator->add('storage.do_bucket', '');
        $this->migrator->add('storage.do_endpoint', '');
        $this->migrator->add('storage.do_public_url', '');
        $this->migrator->add('storage.do_use_path_style', false);
    }
};
