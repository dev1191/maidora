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

    public static function group(): string
    {
        return 'storage';
    }
}
