<?php

use App\Enums\PayoutMethod;
use App\Enums\PayoutMode;
use App\Enums\PayoutSchedule;
use Spatie\LaravelSettings\Migrations\SettingsMigration;

return new class extends SettingsMigration
{
    public function up(): void
    {
        $this->migrator->add('general.platform_name', 'Maidora');
        $this->migrator->add('general.tagline', 'Care for Every Corner.');
        $this->migrator->add('general.support_email', 'support@maidora.local');
        $this->migrator->add('general.support_phone', '+977-01-0000000');
        $this->migrator->add('general.default_timezone', 'Asia/Kathmandu');
        $this->migrator->add('general.default_currency', 'NPR');
        $this->migrator->add('general.maintenance_mode', false);

        $this->migrator->add('booking.min_lead_time_minutes', 60);
        $this->migrator->add('booking.cancellation_cutoff_minutes', 120);
        $this->migrator->add('booking.reschedule_cutoff_minutes', 120);
        $this->migrator->add('booking.offer_expiry_seconds', 20);
        $this->migrator->add('booking.max_dispatch_rounds', 3);
        $this->migrator->add('booking.quote_expiry_minutes', 15);

        $this->migrator->add('pricing.default_tax_mode', 'exclusive');
        $this->migrator->add('pricing.default_tax_rate', '0.00');
        $this->migrator->add('pricing.platform_fee_amount', '0.00');
        $this->migrator->add('pricing.rounding_mode', 'half_up');
        $this->migrator->add('pricing.minimum_booking_amount', '0.00');

        $this->migrator->add('worker.onboarding_enabled', true);
        $this->migrator->add('worker.require_training', true);
        $this->migrator->add('worker.auto_approve_documents', false);
        $this->migrator->add('worker.location_freshness_seconds', 120);
        $this->migrator->add('worker.inactivity_offline_minutes', 30);

        $this->migrator->add('payout.payouts_enabled', true);
        $this->migrator->add('payout.payout_mode', PayoutMode::Manual->value);
        $this->migrator->add('payout.payout_schedule', PayoutSchedule::Monthly->value);
        $this->migrator->add('payout.payout_day_of_week', null);
        $this->migrator->add('payout.minimum_payout_amount', '500.00');
        $this->migrator->add('payout.payout_currency', 'NPR');
        $this->migrator->add('payout.default_payout_method', PayoutMethod::BankTransfer->value);
        $this->migrator->add('payout.allowed_payout_methods', [
            PayoutMethod::BankTransfer->value,
            PayoutMethod::MobileWallet->value,
        ]);
        $this->migrator->add('payout.earning_hold_hours', 24);
        $this->migrator->add('payout.platform_payout_fee', '0.00');
        $this->migrator->add('payout.automatic_payouts_enabled', false);

        $this->migrator->add('notifications.push_enabled', true);
        $this->migrator->add('notifications.sms_enabled', true);
        $this->migrator->add('notifications.realtime_enabled', true);
        $this->migrator->add('notifications.sms_fallback_for_offers', false);
    }
};
