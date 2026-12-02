<?php

use Spatie\LaravelSettings\Migrations\SettingsMigration;

return new class extends SettingsMigration
{
    public function up(): void
    {
        $this->migrator->add('pricing.tax_label', 'Tax');
        $this->migrator->add('pricing.platform_fee_type', 'fixed');
        $this->migrator->add('pricing.cancellation_fee_amount', '0.00');
        $this->migrator->add('pricing.surge_pricing_enabled', true);
        $this->migrator->add('pricing.max_surge_multiplier', '2.00');
        $this->migrator->add('pricing.allow_coupon_stacking', false);
    }

    public function down(): void
    {
        $this->migrator->deleteIfExists('pricing.tax_label');
        $this->migrator->deleteIfExists('pricing.platform_fee_type');
        $this->migrator->deleteIfExists('pricing.cancellation_fee_amount');
        $this->migrator->deleteIfExists('pricing.surge_pricing_enabled');
        $this->migrator->deleteIfExists('pricing.max_surge_multiplier');
        $this->migrator->deleteIfExists('pricing.allow_coupon_stacking');
    }
};
