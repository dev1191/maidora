<?php

use App\Settings\GeneralSettings;

test('config endpoint exposes the configured currency format', function () {
    $settings = app(GeneralSettings::class);
    $settings->default_currency = 'USD';
    $settings->currency_position = 'right';
    $settings->currency_decimal_separator = 'comma';
    $settings->save();

    $this->getJson('/api/v1/config')
        ->assertOk()
        ->assertJsonPath('data.currency.code', 'USD')
        ->assertJsonPath('data.currency.symbol', '$')
        ->assertJsonPath('data.currency.position', 'right')
        ->assertJsonPath('data.currency.decimal_separator', 'comma');
});

test('config endpoint falls back to safe defaults when currency is unset', function () {
    $this->getJson('/api/v1/config')
        ->assertOk()
        ->assertJsonPath('data.currency.code', 'INR')
        ->assertJsonPath('data.currency.symbol', '₹')
        ->assertJsonPath('data.currency.position', 'left')
        ->assertJsonPath('data.currency.decimal_separator', 'dot');
});
