<?php

namespace App\Http\Controllers\Api\V1;

use App\Settings\GeneralSettings;
use App\Settings\PricingSettings;
use Illuminate\Http\JsonResponse;

class ConfigController extends ApiController
{
    /**
     * Public client configuration, including the currency format the mobile
     * and web clients should apply when rendering amounts.
     */
    public function show(GeneralSettings $settings, PricingSettings $pricingSettings): JsonResponse
    {
        $code = default_currency('INR');

        return $this->success([
            'app' => [
                'platform_name' => $settings->platform_name,
                'tagline' => $settings->tagline,
                'support_email' => $settings->support_email,
                'support_phone' => $settings->support_phone,
                'light_logo' => $settings->light_logo,
                'dark_logo' => $settings->dark_logo,
            ],
            'maintenance' => [
                'enabled' => $settings->maintenance_mode,
                'message' => $settings->maintenance_text,
            ],
            'locale' => [
                'timezone' => $settings->default_timezone,
                'date_format' => $settings->date_format,
                'time_format' => $settings->time_format,
            ],
            'currency' => [
                'code' => $code,
                'symbol' => currency_symbol($code),
                'position' => $settings->currency_position === 'right' ? 'right' : 'left',
                'decimal_separator' => $settings->currency_decimal_separator === 'comma' ? 'comma' : 'dot',
            ],
            'booking' => [
                'grace_time_minutes' => $settings->grace_time_minutes,
                'door_wait_minutes' => $settings->door_wait_minutes,
                'late_cancel_fee_minor' => $settings->late_cancel_fee_minor,
                'cancellation_fee_amount' => (float) $pricingSettings->cancellation_fee_amount,
                'instant_cancel_fee_amount' => (float) $pricingSettings->instant_cancel_fee_amount,
                'pack_refund_fee_amount' => (float) $pricingSettings->pack_refund_fee_amount,
            ],
            'payments' => [
                'mode' => in_array($pricingSettings->payment_checkout_mode, ['web', 'sdk'], true)
                    ? $pricingSettings->payment_checkout_mode
                    : 'web',
                'sdk_fallback_to_web' => (bool) $pricingSettings->payment_sdk_fallback_to_web,
                'return_url_prefix' => $pricingSettings->payment_return_url_prefix ?: url('/api/v1/payments/'),
            ],
        ]);
    }
}
