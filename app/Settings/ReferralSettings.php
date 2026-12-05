<?php

namespace App\Settings;

use Spatie\LaravelSettings\Settings;

class ReferralSettings extends Settings
{
    public bool $referrals_enabled = true;

    public string $customer_reward_amount = '100.00';

    public string $worker_reward_amount = '150.00';

    public string $min_booking_amount = '0.00';

    public string $reward_currency = 'NPR';

    public static function group(): string
    {
        return 'referral';
    }
}
