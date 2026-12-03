<?php

namespace App\Settings;

use Spatie\LaravelSettings\Settings;

class EmailSettings extends Settings
{
    public string $mailer = 'smtp';

    public string $host = '';

    public int $port = 587;

    public ?string $username = null;

    public ?string $password = null;

    public ?string $encryption = 'tls';

    public string $from_address = 'hello@maidora.local';

    public string $from_name = 'Maidora';

    public ?string $api_key = null;

    public static function group(): string
    {
        return 'email';
    }
}
