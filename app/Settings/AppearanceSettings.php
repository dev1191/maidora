<?php

namespace App\Settings;

use Spatie\LaravelSettings\Settings;

class AppearanceSettings extends Settings
{
    public string $primary_color;

    public string $secondary_color;

    public string $radius;

    public string $theme;

    public static function group(): string
    {
        return 'appearance';
    }
}
