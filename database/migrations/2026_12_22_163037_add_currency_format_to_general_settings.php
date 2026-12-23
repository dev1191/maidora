<?php

use Illuminate\Database\Migrations\Migration;
use Spatie\LaravelSettings\Models\SettingsProperty;

return new class extends Migration
{
    /**
     * Seed the currency format defaults into the general settings group.
     * spatie/laravel-settings stores settings as key/value rows, so no schema
     * change is required; this persists the defaults for existing installs.
     */
    public function up(): void
    {
        $settings = [
            'currency_position' => 'left',
            'currency_decimal_separator' => 'dot',
        ];

        foreach ($settings as $name => $value) {
            SettingsProperty::updateOrCreate(
                ['group' => 'general', 'name' => $name],
                ['payload' => json_encode($value), 'locked' => false],
            );
        }
    }

    public function down(): void
    {
        SettingsProperty::query()
            ->where('group', 'general')
            ->whereIn('name', ['currency_position', 'currency_decimal_separator'])
            ->delete();
    }
};
