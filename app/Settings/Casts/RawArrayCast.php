<?php

namespace App\Settings\Casts;

use Spatie\LaravelSettings\SettingsCasts\SettingsCast;

class RawArrayCast implements SettingsCast
{
    /**
     * @return array<mixed>
     */
    public function get(mixed $payload): array
    {
        return (array) $payload;
    }

    /**
     * @return array<mixed>
     */
    public function set(mixed $payload): array
    {
        return (array) $payload;
    }
}
