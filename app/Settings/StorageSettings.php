<?php

namespace App\Settings;

use Spatie\LaravelSettings\Settings;

class StorageSettings extends Settings
{
    public string $driver = 'local';

    public string $r2_account_id = '';

    public string $r2_access_key_id = '';

    public string $r2_secret_access_key = '';

    public string $r2_bucket = '';

    public string $r2_endpoint = '';

    public string $r2_public_url = '';

    public bool $r2_use_path_style = false;

    public string $s3_access_key_id = '';

    public string $s3_secret_access_key = '';

    public string $s3_region = 'us-east-1';

    public string $s3_bucket = '';

    public string $s3_endpoint = '';

    public string $s3_public_url = '';

    public bool $s3_use_path_style = false;

    public string $do_access_key_id = '';

    public string $do_secret_access_key = '';

    public string $do_region = 'nyc3';

    public string $do_bucket = '';

    public string $do_endpoint = '';

    public string $do_public_url = '';

    public bool $do_use_path_style = false;

    public static function group(): string
    {
        return 'storage';
    }
}
