<?php

use Spatie\LaravelSettings\Migrations\SettingsMigration;

return new class extends SettingsMigration
{
    public function up(): void
    {
        if (! $this->migrator->exists('pricing.instant_cancel_fee_amount')) {
            $this->migrator->add('pricing.instant_cancel_fee_amount', '0.00');
        }

        if (! $this->migrator->exists('pricing.pack_refund_fee_amount')) {
            $this->migrator->add('pricing.pack_refund_fee_amount', '0.00');
        }

        if (! $this->migrator->exists('pricing.auto_refund_cancelled_booking_to_wallet')) {
            $this->migrator->add('pricing.auto_refund_cancelled_booking_to_wallet', true);
        }
    }

    public function down(): void
    {
        foreach ([
            'pricing.instant_cancel_fee_amount',
            'pricing.pack_refund_fee_amount',
            'pricing.auto_refund_cancelled_booking_to_wallet',
        ] as $key) {
            if ($this->migrator->exists($key)) {
                $this->migrator->delete($key);
            }
        }
    }
};
