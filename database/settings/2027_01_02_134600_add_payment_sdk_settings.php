<?php

declare(strict_types=1);

use Spatie\LaravelSettings\Migrations\SettingsMigration;

return new class extends SettingsMigration
{
    public function up(): void
    {
        $this->migrator->add('pricing.payment_checkout_mode', 'web');
        $this->migrator->add('pricing.payment_sdk_fallback_to_web', true);
        $this->migrator->add('pricing.payment_return_url_prefix', null);
    }

    public function down(): void
    {
        $this->migrator->delete('pricing.payment_checkout_mode');
        $this->migrator->delete('pricing.payment_sdk_fallback_to_web');
        $this->migrator->delete('pricing.payment_return_url_prefix');
    }
};
