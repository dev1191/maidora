<?php

namespace Database\Seeders;

use App\Enums\DateFormat;
use App\Enums\TimeFormat;
use Illuminate\Database\Seeder;
use Spatie\LaravelSettings\Models\SettingsProperty;

class SettingsSeeder extends Seeder
{
    public function run(): void
    {
        $settings = [
            'platform_name' => 'Maidora',
            'tagline' => '',
            'support_email' => '',
            'support_phone' => '',
            'default_timezone' => 'Asia/Kathmandu',
            'default_currency' => 'NPR',
            'date_format' => DateFormat::Iso->value,
            'time_format' => TimeFormat::Hour12->value,
            'maintenance_mode' => false,
            'max_earnings_date_range_days' => 90,
            'android_app_url' => null,
            'ios_app_url' => null,
            'light_logo' => null,
            'dark_logo' => null,
            'favicon' => null,
        ];

        foreach ($settings as $name => $value) {
            SettingsProperty::updateOrCreate(
                ['group' => 'general', 'name' => $name],
                ['payload' => json_encode($value), 'locked' => false],
            );
        }
    }
}
