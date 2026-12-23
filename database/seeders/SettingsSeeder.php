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
            'support_email' => 'support@maidora.local',
            'support_phone' => '8887888988',
            'default_timezone' => 'Asia/Kolkata',
            'default_currency' => 'INR',
            'currency_position' => 'left',
            'currency_decimal_separator' => 'dot',
            'date_format' => DateFormat::Iso->value,
            'time_format' => TimeFormat::Hour12->value,
            'maintenance_mode' => false,
            'maintenance_text' => 'We are currently undergoing scheduled maintenance. The system will be back online shortly. Thank you for your patience!',
            'max_earnings_date_range_days' => 90,
            'grace_time_minutes' => 10,
            'on_time_bonus_minor' => 5000,
            'late_penalty_minor' => 5000,
            'absent_penalty_minor' => 20000,
            'late_cancel_fee_minor' => 5000,
            'door_wait_minutes' => 10,
            'android_app_url' => null,
            'ios_app_url' => null,
            'light_logo' => '/branding/light_logo.png',
            'dark_logo' => '/branding/dark_logo.png',
            'favicon' => '/branding/favicon.png',
        ];

        foreach ($settings as $name => $value) {
            SettingsProperty::updateOrCreate(
                ['group' => 'general', 'name' => $name],
                ['payload' => json_encode($value), 'locked' => false],
            );
        }
    }
}
