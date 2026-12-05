<?php

use Spatie\LaravelSettings\Migrations\SettingsMigration;

return new class extends SettingsMigration
{
    public function up(): void
    {
        $this->migrator->add('referral.referrals_enabled', true);
        $this->migrator->add('referral.customer_reward_amount', '100.00');
        $this->migrator->add('referral.worker_reward_amount', '150.00');
        $this->migrator->add('referral.min_booking_amount', '0.00');
        $this->migrator->add('referral.reward_currency', 'NPR');
    }

    public function down(): void
    {
        $this->migrator->deleteIfExists('referral.referrals_enabled');
        $this->migrator->deleteIfExists('referral.customer_reward_amount');
        $this->migrator->deleteIfExists('referral.worker_reward_amount');
        $this->migrator->deleteIfExists('referral.min_booking_amount');
        $this->migrator->deleteIfExists('referral.reward_currency');
    }
};
