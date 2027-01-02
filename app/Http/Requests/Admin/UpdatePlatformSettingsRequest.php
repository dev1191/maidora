<?php

namespace App\Http\Requests\Admin;

use App\Enums\DateFormat;
use App\Enums\PayoutMethod;
use App\Enums\PayoutMode;
use App\Enums\PayoutSchedule;
use App\Enums\TimeFormat;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdatePlatformSettingsRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->can('settings.manage') ?? false;
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'platform_name' => ['required', 'string', 'max:80'],
            'tagline' => ['required', 'string', 'max:160'],
            'support_email' => ['required', 'email', 'max:255'],
            'support_phone' => ['required', 'string', 'max:32'],
            'default_timezone' => ['required', 'timezone:all'],
            'default_currency' => ['required', 'string', 'size:3'],
            'currency_position' => ['sometimes', 'string', Rule::in(['left', 'right'])],
            'currency_decimal_separator' => ['sometimes', 'string', Rule::in(['dot', 'comma'])],
            'date_format' => ['required', 'string', Rule::enum(DateFormat::class)],
            'time_format' => ['required', 'string', Rule::enum(TimeFormat::class)],
            'maintenance_mode' => ['required', 'boolean'],
            'maintenance_text' => ['required', 'string', 'max:1000'],
            'android_app_url' => ['nullable', 'url', 'max:255'],
            'ios_app_url' => ['nullable', 'url', 'max:255'],
            'light_logo' => ['nullable', 'file', 'mimes:jpeg,jpg,png,webp,svg', 'max:2048'],
            'dark_logo' => ['nullable', 'file', 'mimes:jpeg,jpg,png,webp,svg', 'max:2048'],
            'favicon' => ['nullable', 'file', 'mimes:png,webp,svg,ico', 'max:1024'],
            'remove_light_logo' => ['sometimes', 'boolean'],
            'remove_dark_logo' => ['sometimes', 'boolean'],
            'remove_favicon' => ['sometimes', 'boolean'],
            'min_lead_time_minutes' => ['required', 'integer', 'min:0', 'max:10080'],
            'cancellation_cutoff_minutes' => ['required', 'integer', 'min:0', 'max:10080'],
            'reschedule_cutoff_minutes' => ['required', 'integer', 'min:0', 'max:10080'],
            'offer_expiry_seconds' => ['required', 'integer', 'min:5', 'max:300'],
            'max_dispatch_rounds' => ['required', 'integer', 'min:1', 'max:10'],
            'quote_expiry_minutes' => ['required', 'integer', 'min:1', 'max:120'],
            'scheduled_dispatch_lead_minutes' => ['sometimes', 'integer', 'min:15', 'max:2880'],
            'booking_reminder_minutes' => ['sometimes', 'integer', 'min:5', 'max:720'],
            'payouts_enabled' => ['sometimes', 'boolean'],
            'payout_mode' => ['sometimes', 'string', Rule::enum(PayoutMode::class)],
            'payout_schedule' => ['sometimes', 'string', Rule::enum(PayoutSchedule::class)],
            'payout_day_of_week' => ['nullable', 'integer', 'min:0', 'max:6'],
            'minimum_payout_amount' => ['sometimes', 'numeric', 'min:0'],
            'payout_currency' => ['sometimes', 'string', 'size:3'],
            'default_payout_method' => ['sometimes', 'string', Rule::enum(PayoutMethod::class)],
            'allowed_payout_methods' => ['sometimes', 'array'],
            'allowed_payout_methods.*' => ['string', Rule::enum(PayoutMethod::class)],
            'earning_hold_hours' => ['sometimes', 'integer', 'min:0', 'max:720'],
            'platform_payout_fee' => ['sometimes', 'numeric', 'min:0'],
            'automatic_payouts_enabled' => ['sometimes', 'boolean'],
            'onboarding_enabled' => ['sometimes', 'boolean'],
            'require_training' => ['sometimes', 'boolean'],
            'auto_approve_documents' => ['sometimes', 'boolean'],
            'auto_approve_clean_shifts' => ['sometimes', 'boolean'],
            'missed_checkout_grace_minutes' => ['sometimes', 'integer', 'min:15', 'max:720'],
            'checkout_reminder_minutes' => ['sometimes', 'integer', 'min:0', 'max:240'],
            'location_freshness_seconds' => ['sometimes', 'integer', 'min:10', 'max:3600'],
            'inactivity_offline_minutes' => ['sometimes', 'integer', 'min:1', 'max:1440'],
            'default_lunch_start' => ['sometimes', 'string', 'size:5'],
            'default_lunch_end' => ['sometimes', 'string', 'size:5'],
            'default_working_hours' => ['sometimes', 'array'],
            'default_working_hours.*.start' => ['required_with:default_working_hours', 'string', 'size:5'],
            'default_working_hours.*.end' => ['required_with:default_working_hours', 'string', 'size:5'],
            'tax_label' => ['sometimes', 'string', 'max:32'],
            'default_tax_mode' => ['sometimes', 'string', Rule::in(['exclusive', 'inclusive'])],
            'default_tax_rate' => ['sometimes', 'numeric', 'min:0', 'max:100'],
            'platform_fee_type' => ['sometimes', 'string', Rule::in(['fixed', 'percentage'])],
            'platform_fee_amount' => ['sometimes', 'numeric', 'min:0'],
            'cancellation_fee_amount' => ['sometimes', 'numeric', 'min:0'],
            'instant_cancel_fee_amount' => ['sometimes', 'numeric', 'min:0'],
            'pack_refund_fee_amount' => ['sometimes', 'numeric', 'min:0'],
            'auto_refund_cancelled_booking_to_wallet' => ['sometimes', 'boolean'],
            'payment_checkout_mode' => ['sometimes', 'string', Rule::in(['web', 'sdk'])],
            'payment_sdk_fallback_to_web' => ['sometimes', 'boolean'],
            'payment_return_url_prefix' => ['sometimes', 'nullable', 'url', 'max:255'],
            'rounding_mode' => ['sometimes', 'string', Rule::in(['half_up', 'floor', 'ceil'])],
            'minimum_booking_amount' => ['sometimes', 'numeric', 'min:0'],
            'base_hourly_rate' => ['sometimes', 'numeric', 'min:0'],
            'allowed_durations' => ['sometimes', 'string', 'max:255'],
            'surge_pricing_enabled' => ['sometimes', 'boolean'],
            'max_surge_multiplier' => ['sometimes', 'numeric', 'min:1', 'max:10'],
            'allow_coupon_stacking' => ['sometimes', 'boolean'],
            'push_enabled' => ['sometimes', 'boolean'],
            'sms_enabled' => ['sometimes', 'boolean'],
            'realtime_enabled' => ['sometimes', 'boolean'],
            'sms_fallback_for_offers' => ['sometimes', 'boolean'],
            'mailer' => ['sometimes', 'string', Rule::in(['smtp', 'resend', 'postmark', 'ses', 'mailgun', 'log', 'sendmail'])],
            'host' => ['nullable', 'string', 'max:255'],
            'port' => ['sometimes', 'integer', 'min:1', 'max:65535'],
            'username' => ['nullable', 'string', 'max:255'],
            'password' => ['nullable', 'string', 'max:255'],
            'api_key' => ['nullable', 'string', 'max:255'],
            'referrals_enabled' => ['sometimes', 'boolean'],
            'customer_reward_amount' => ['sometimes', 'numeric', 'min:0'],
            'worker_reward_amount' => ['sometimes', 'numeric', 'min:0'],
            'min_booking_amount_referral' => ['sometimes', 'numeric', 'min:0'],
            'reward_currency' => ['sometimes', 'string', 'size:3'],
            'encryption' => ['nullable', 'string', Rule::in(['tls', 'ssl', ''])],
            'from_address' => ['sometimes', 'email', 'max:255'],
            'from_name' => ['sometimes', 'string', 'max:120'],
            'storage_driver' => ['sometimes', 'string', Rule::in(['local', 'r2', 's3', 'spaces'])],
            'r2_account_id' => ['nullable', 'string', 'max:128'],
            'r2_access_key_id' => ['nullable', 'string', 'max:255'],
            'r2_secret_access_key' => ['nullable', 'string', 'max:255'],
            'r2_bucket' => ['nullable', 'string', 'max:128'],
            'r2_endpoint' => ['nullable', 'url', 'max:255'],
            'r2_public_url' => ['nullable', 'url', 'max:255'],
            'r2_use_path_style' => ['sometimes', 'boolean'],
            's3_access_key_id' => ['nullable', 'string', 'max:255'],
            's3_secret_access_key' => ['nullable', 'string', 'max:255'],
            's3_region' => ['nullable', 'string', 'max:64'],
            's3_bucket' => ['nullable', 'string', 'max:128'],
            's3_endpoint' => ['nullable', 'url', 'max:255'],
            's3_public_url' => ['nullable', 'url', 'max:255'],
            's3_use_path_style' => ['sometimes', 'boolean'],
            'do_access_key_id' => ['nullable', 'string', 'max:255'],
            'do_secret_access_key' => ['nullable', 'string', 'max:255'],
            'do_region' => ['nullable', 'string', 'max:64'],
            'do_bucket' => ['nullable', 'string', 'max:128'],
            'do_endpoint' => ['nullable', 'url', 'max:255'],
            'do_public_url' => ['nullable', 'url', 'max:255'],
            'do_use_path_style' => ['sometimes', 'boolean'],
            'reason' => ['nullable', 'string', 'max:255'],
        ];
    }
}
