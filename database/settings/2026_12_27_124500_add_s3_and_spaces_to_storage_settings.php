<?php

use Spatie\LaravelSettings\Migrations\SettingsMigration;

return new class extends SettingsMigration
{
    public function up(): void
    {
        $defaults = [
            'storage.s3_access_key_id' => '',
            'storage.s3_secret_access_key' => '',
            'storage.s3_region' => 'us-east-1',
            'storage.s3_bucket' => '',
            'storage.s3_endpoint' => '',
            'storage.s3_public_url' => '',
            'storage.s3_use_path_style' => false,
            'storage.do_access_key_id' => '',
            'storage.do_secret_access_key' => '',
            'storage.do_region' => 'nyc3',
            'storage.do_bucket' => '',
            'storage.do_endpoint' => '',
            'storage.do_public_url' => '',
            'storage.do_use_path_style' => false,
        ];

        foreach ($defaults as $key => $value) {
            if (! $this->migrator->exists($key)) {
                $this->migrator->add($key, $value);
            }
        }
    }
};
