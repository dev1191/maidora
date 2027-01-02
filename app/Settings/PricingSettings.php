<?php

namespace App\Settings;

use Spatie\LaravelSettings\Settings;

class PricingSettings extends Settings
{
    public string $tax_label;

    public string $default_tax_mode;

    public string $default_tax_rate;

    public string $platform_fee_type;

    public string $platform_fee_amount;

    public string $cancellation_fee_amount;

    public string $instant_cancel_fee_amount = '0.00';

    public string $pack_refund_fee_amount = '0.00';

    public bool $auto_refund_cancelled_booking_to_wallet = true;

    public string $rounding_mode;

    public string $minimum_booking_amount;

    public string $base_hourly_rate = '99.00';

    /** @var list<int> */
    public array $allowed_durations = [60, 90, 120, 180];

    public bool $surge_pricing_enabled;

    public string $max_surge_multiplier;

    public bool $allow_coupon_stacking;

    public string $payment_checkout_mode = 'web';

    public bool $payment_sdk_fallback_to_web = true;

    public ?string $payment_return_url_prefix = null;

    public static function group(): string
    {
        return 'pricing';
    }
}
