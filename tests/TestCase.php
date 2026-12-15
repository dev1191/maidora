<?php

namespace Tests;

use Illuminate\Foundation\Testing\TestCase as BaseTestCase;
use Illuminate\Support\Facades\Schema;
use Laravel\Fortify\Features;
use Spatie\LaravelSettings\Models\SettingsProperty;

abstract class TestCase extends BaseTestCase
{
    protected function skipUnlessFortifyHas(string $feature, ?string $message = null): void
    {
        if (! Features::enabled($feature)) {
            $this->markTestSkipped($message ?? "Fortify feature [{$feature}] is not enabled.");
        }
    }

    protected function setUp(): void
    {
        parent::setUp();

        if (Schema::hasTable('settings')) {
            SettingsProperty::updateOrCreate(
                ['group' => 'general', 'name' => 'max_earnings_date_range_days'],
                ['payload' => json_encode(90), 'locked' => false],
            );
        }
    }
}
