<?php

declare(strict_types=1);

namespace App\Services;

use App\Domain\Payment\Models\PaymentGateway;
use App\Enums\DateFormat;
use App\Enums\TimeFormat;
use App\Http\Requests\Admin\UpdatePlatformSettingsRequest;
use App\Models\ApiCredential;
use App\Settings\BookingSettings;
use App\Settings\EmailSettings;
use App\Settings\GeneralSettings;
use App\Settings\NotificationSettings;
use App\Settings\OperationsSlaSettings;
use App\Settings\PayoutSettings;
use App\Settings\PricingSettings;
use App\Settings\ReferralSettings;
use App\Settings\StorageSettings;
use App\Settings\WorkerSettings;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Nnjeim\World\Models\Currency;
use Nnjeim\World\Models\Timezone;
use Throwable;

class AdminSettingsService
{
    public function __construct(
        private readonly GeneralSettings $general,
        private readonly BookingSettings $booking,
        private readonly PayoutSettings $payout,
        private readonly WorkerSettings $worker,
        private readonly PricingSettings $pricing,
        private readonly NotificationSettings $notifications,
        private readonly EmailSettings $email,
        private readonly ReferralSettings $referral,
        private readonly StorageSettings $storage,
        private readonly OperationsSlaSettings $sla,
    ) {}

    /**
     * @return array<string, mixed>
     */
    public function editData(): array
    {
        $timezones = [];
        $currencies = [];

        try {
            $timezones = Timezone::query()
                ->orderBy('name')
                ->pluck('name')
                ->unique()
                ->values()
                ->all();

            $currencies = Currency::query()
                ->orderBy('code')
                ->get(['code', 'name', 'symbol'])
                ->unique('code')
                ->values()
                ->map(fn (Currency $currency): array => [
                    'code' => $currency->code,
                    'name' => $currency->name,
                    'symbol' => $currency->symbol,
                ])
                ->all();
        } catch (Throwable) {
            // Fall back to empty option lists if world tables are not migrated yet.
        }

        return [
            'operations_sla' => [
                'dispatch_searching_alert_minutes' => $this->sla->dispatch_searching_alert_minutes,
                'ticket_high_priority_response_minutes' => $this->sla->ticket_high_priority_response_minutes,
                'ticket_normal_response_minutes' => $this->sla->ticket_normal_response_minutes,
                'worker_verification_review_hours' => $this->sla->worker_verification_review_hours,
                'safety_issue_acknowledge_minutes' => $this->sla->safety_issue_acknowledge_minutes,
                'finance_exception_review_hours' => $this->sla->finance_exception_review_hours,
                'grace_time_minutes' => $this->general->grace_time_minutes,
                'on_time_bonus_minor' => $this->general->on_time_bonus_minor,
                'late_penalty_minor' => $this->general->late_penalty_minor,
                'absent_penalty_minor' => $this->general->absent_penalty_minor,
                'late_cancel_fee_minor' => $this->general->late_cancel_fee_minor,
                'door_wait_minutes' => $this->general->door_wait_minutes,
                'max_earnings_date_range_days' => $this->general->max_earnings_date_range_days,
            ],
            'timezones' => $timezones,
            'currencies' => $currencies,
            'dateFormats' => DateFormat::options(),
            'timeFormats' => TimeFormat::options(),
            'general' => [
                'platform_name' => $this->general->platform_name,
                'tagline' => $this->general->tagline,
                'support_email' => demo_mask_email($this->general->support_email),
                'support_phone' => demo_mask_phone($this->general->support_phone),
                'default_timezone' => $this->general->default_timezone,
                'default_currency' => $this->general->default_currency,
                'currency_position' => $this->general->currency_position,
                'currency_decimal_separator' => $this->general->currency_decimal_separator,
                'date_format' => $this->general->date_format,
                'time_format' => $this->general->time_format,
                'maintenance_mode' => $this->general->maintenance_mode,
                'maintenance_text' => $this->general->maintenance_text,
                'android_app_url' => $this->general->android_app_url ?? '',
                'ios_app_url' => $this->general->ios_app_url ?? '',
                'light_logo_url' => $this->general->light_logo ? Storage::disk('public')->url($this->general->light_logo) : null,
                'dark_logo_url' => $this->general->dark_logo ? Storage::disk('public')->url($this->general->dark_logo) : null,
                'favicon_url' => $this->general->favicon ? Storage::disk('public')->url($this->general->favicon) : null,
            ],
            'booking' => [
                'min_lead_time_minutes' => $this->booking->min_lead_time_minutes,
                'cancellation_cutoff_minutes' => $this->booking->cancellation_cutoff_minutes,
                'reschedule_cutoff_minutes' => $this->booking->reschedule_cutoff_minutes,
                'offer_expiry_seconds' => $this->booking->offer_expiry_seconds,
                'max_dispatch_rounds' => $this->booking->max_dispatch_rounds,
                'quote_expiry_minutes' => $this->booking->quote_expiry_minutes,
                'scheduled_dispatch_lead_minutes' => $this->booking->scheduled_dispatch_lead_minutes,
                'booking_reminder_minutes' => $this->booking->booking_reminder_minutes,
            ],
            'payout' => [
                'payouts_enabled' => $this->payout->payouts_enabled,
                'payout_mode' => $this->payout->payout_mode,
                'payout_schedule' => $this->payout->payout_schedule,
                'payout_day_of_week' => $this->payout->payout_day_of_week,
                'minimum_payout_amount' => $this->payout->minimum_payout_amount,
                'payout_currency' => $this->payout->payout_currency,
                'default_payout_method' => $this->payout->default_payout_method,
                'allowed_payout_methods' => $this->payout->allowed_payout_methods,
                'earning_hold_hours' => $this->payout->earning_hold_hours,
                'platform_payout_fee' => $this->payout->platform_payout_fee,
                'automatic_payouts_enabled' => $this->payout->automatic_payouts_enabled,
            ],
            'worker' => [
                'onboarding_enabled' => $this->worker->onboarding_enabled,
                'require_training' => $this->worker->require_training,
                'auto_approve_documents' => $this->worker->auto_approve_documents,
                'auto_approve_clean_shifts' => $this->worker->auto_approve_clean_shifts,
                'missed_checkout_grace_minutes' => $this->worker->missed_checkout_grace_minutes,
                'checkout_reminder_minutes' => $this->worker->checkout_reminder_minutes,
                'location_freshness_seconds' => $this->worker->location_freshness_seconds,
                'inactivity_offline_minutes' => $this->worker->inactivity_offline_minutes,
                'default_lunch_start' => $this->worker->default_lunch_start,
                'default_lunch_end' => $this->worker->default_lunch_end,
                'default_working_hours' => $this->worker->default_working_hours,
            ],
            'pricing' => [
                'tax_label' => $this->pricing->tax_label,
                'default_tax_mode' => $this->pricing->default_tax_mode,
                'default_tax_rate' => $this->pricing->default_tax_rate,
                'platform_fee_type' => $this->pricing->platform_fee_type,
                'platform_fee_amount' => $this->pricing->platform_fee_amount,
                'cancellation_fee_amount' => $this->pricing->cancellation_fee_amount,
                'payment_checkout_mode' => $this->pricing->payment_checkout_mode ?? 'web',
                'payment_sdk_fallback_to_web' => (bool) ($this->pricing->payment_sdk_fallback_to_web ?? true),
                'payment_return_url_prefix' => $this->pricing->payment_return_url_prefix ?? '',
                'rounding_mode' => $this->pricing->rounding_mode,
                'minimum_booking_amount' => $this->pricing->minimum_booking_amount,
                'base_hourly_rate' => $this->pricing->base_hourly_rate,
                'allowed_durations' => implode(', ', $this->pricing->allowed_durations ?: [60, 90, 120, 180]),
                'surge_pricing_enabled' => $this->pricing->surge_pricing_enabled,
                'max_surge_multiplier' => $this->pricing->max_surge_multiplier,
                'allow_coupon_stacking' => $this->pricing->allow_coupon_stacking,
            ],
            'notifications' => [
                'push_enabled' => $this->notifications->push_enabled,
                'sms_enabled' => $this->notifications->sms_enabled,
                'realtime_enabled' => $this->notifications->realtime_enabled,
                'sms_fallback_for_offers' => $this->notifications->sms_fallback_for_offers,
            ],
            'email' => [
                'mailer' => $this->email->mailer,
                'host' => $this->email->host,
                'port' => $this->email->port,
                'username' => demo_mask_email($this->email->username) ?? '',
                'password' => '',
                'has_password' => filled($this->email->password),
                'encryption' => $this->email->encryption ?? 'tls',
                'from_address' => demo_mask_email($this->email->from_address) ?? $this->email->from_address,
                'from_name' => $this->email->from_name,
                'api_key' => '',
                'has_api_key' => filled($this->email->api_key),
            ],
            'referral' => [
                'referrals_enabled' => $this->referral->referrals_enabled,
                'customer_reward_amount' => $this->referral->customer_reward_amount,
                'worker_reward_amount' => $this->referral->worker_reward_amount,
                'min_booking_amount_referral' => $this->referral->min_booking_amount,
                'reward_currency' => $this->referral->reward_currency,
            ],
            'storage' => [
                'storage_driver' => $this->storage->driver,
                'r2_account_id' => demo_mask_secret($this->storage->r2_account_id) ?? '',
                'r2_access_key_id' => demo_mask_secret($this->storage->r2_access_key_id) ?? '',
                'r2_secret_access_key' => '',
                'has_r2_secret' => $this->storage->r2_secret_access_key !== '',
                'r2_bucket' => $this->storage->r2_bucket,
                'r2_endpoint' => $this->storage->r2_endpoint,
                'r2_public_url' => $this->storage->r2_public_url,
                'r2_use_path_style' => $this->storage->r2_use_path_style,
                's3_access_key_id' => demo_mask_secret($this->storage->s3_access_key_id) ?? '',
                's3_secret_access_key' => '',
                'has_s3_secret' => $this->storage->s3_secret_access_key !== '',
                's3_region' => $this->storage->s3_region,
                's3_bucket' => $this->storage->s3_bucket,
                's3_endpoint' => $this->storage->s3_endpoint,
                's3_public_url' => $this->storage->s3_public_url,
                's3_use_path_style' => $this->storage->s3_use_path_style,
                'do_access_key_id' => demo_mask_secret($this->storage->do_access_key_id) ?? '',
                'do_secret_access_key' => '',
                'has_do_secret' => $this->storage->do_secret_access_key !== '',
                'do_region' => $this->storage->do_region,
                'do_bucket' => $this->storage->do_bucket,
                'do_endpoint' => $this->storage->do_endpoint,
                'do_public_url' => $this->storage->do_public_url,
                'do_use_path_style' => $this->storage->do_use_path_style,
            ],
            'paymentGateways' => PaymentGateway::query()
                ->orderBy('sort_order')
                ->orderBy('id')
                ->get()
                ->map(fn (PaymentGateway $gateway): array => [
                    'id' => $gateway->id,
                    'code' => $gateway->code,
                    'name' => $gateway->name,
                    'driver' => $gateway->driver,
                    'description' => $gateway->description,
                    'is_active' => $gateway->is_active,
                    'is_test_mode' => $gateway->is_test_mode,
                    'sort_order' => $gateway->sort_order,
                    'supported_currencies' => $gateway->config['supported_currencies'] ?? [],
                    'checkout_mode' => $gateway->config['checkout_mode'] ?? null,
                    'merchant_country_code' => $gateway->config['merchant_country_code'] ?? 'IN',
                    'merchant_identifier' => $gateway->config['merchant_identifier'] ?? null,
                    'merchant_id' => $gateway->config['merchant_id'] ?? null,
                    'google_pay_enabled' => (bool) ($gateway->config['google_pay_enabled'] ?? false),
                    'apple_pay_enabled' => (bool) ($gateway->config['apple_pay_enabled'] ?? false),
                    'credential_fields' => $gateway->credentialFields(),
                    'credentials' => $gateway->safeCredentialsForAdmin(),
                ])
                ->all(),
            'apiCredentials' => $this->apiCredentialSummaries(),
        ];
    }

    /**
     * @param  array<string, mixed>  $validated
     */
    public function update(UpdatePlatformSettingsRequest $request, array $validated): void
    {
        $before = [
            'general' => $this->general->toArray(),
            'booking' => $this->booking->toArray(),
        ];

        DB::transaction(function () use ($request, $validated): void {
            $this->general->platform_name = (string) $validated['platform_name'];
            $this->general->tagline = (string) $validated['tagline'];
            $this->general->support_email = (string) $validated['support_email'];
            $this->general->support_phone = (string) $validated['support_phone'];
            $this->general->default_timezone = (string) $validated['default_timezone'];
            $this->general->default_currency = strtoupper((string) $validated['default_currency']);
            $this->general->currency_position = (string) ($validated['currency_position'] ?? $this->general->currency_position);
            $this->general->currency_decimal_separator = (string) ($validated['currency_decimal_separator'] ?? $this->general->currency_decimal_separator);
            $this->general->date_format = (string) $validated['date_format'];
            $this->general->time_format = (string) $validated['time_format'];
            $this->general->maintenance_mode = (bool) $validated['maintenance_mode'];
            $this->general->maintenance_text = (string) $validated['maintenance_text'];
            $this->general->android_app_url = filled($validated['android_app_url'] ?? null) ? (string) $validated['android_app_url'] : null;
            $this->general->ios_app_url = filled($validated['ios_app_url'] ?? null) ? (string) $validated['ios_app_url'] : null;
            $this->syncBrandingAsset($request, 'light_logo', 'remove_light_logo');
            $this->syncBrandingAsset($request, 'dark_logo', 'remove_dark_logo');
            $this->syncBrandingAsset($request, 'favicon', 'remove_favicon');
            $this->general->save();

            $this->booking->min_lead_time_minutes = (int) $validated['min_lead_time_minutes'];
            $this->booking->cancellation_cutoff_minutes = (int) $validated['cancellation_cutoff_minutes'];
            $this->booking->reschedule_cutoff_minutes = (int) $validated['reschedule_cutoff_minutes'];
            $this->booking->offer_expiry_seconds = (int) $validated['offer_expiry_seconds'];
            $this->booking->max_dispatch_rounds = (int) $validated['max_dispatch_rounds'];
            $this->booking->quote_expiry_minutes = (int) $validated['quote_expiry_minutes'];
            $this->booking->scheduled_dispatch_lead_minutes = (int) ($validated['scheduled_dispatch_lead_minutes'] ?? $this->booking->scheduled_dispatch_lead_minutes);
            $this->booking->booking_reminder_minutes = (int) ($validated['booking_reminder_minutes'] ?? $this->booking->booking_reminder_minutes);
            $this->booking->save();

            if (array_key_exists('payouts_enabled', $validated)) {
                $this->payout->payouts_enabled = (bool) $validated['payouts_enabled'];
                $this->payout->payout_mode = (string) ($validated['payout_mode'] ?? $this->payout->payout_mode);
                $this->payout->payout_schedule = (string) ($validated['payout_schedule'] ?? $this->payout->payout_schedule);
                $this->payout->payout_day_of_week = isset($validated['payout_day_of_week']) ? (int) $validated['payout_day_of_week'] : null;
                $this->payout->minimum_payout_amount = (string) ($validated['minimum_payout_amount'] ?? $this->payout->minimum_payout_amount);
                $this->payout->payout_currency = strtoupper((string) ($validated['payout_currency'] ?? $this->payout->payout_currency));
                $this->payout->default_payout_method = (string) ($validated['default_payout_method'] ?? $this->payout->default_payout_method);
                $this->payout->allowed_payout_methods = $validated['allowed_payout_methods'] ?? $this->payout->allowed_payout_methods;
                $this->payout->earning_hold_hours = (int) ($validated['earning_hold_hours'] ?? $this->payout->earning_hold_hours);
                $this->payout->platform_payout_fee = (string) ($validated['platform_payout_fee'] ?? $this->payout->platform_payout_fee);
                $this->payout->automatic_payouts_enabled = (bool) ($validated['automatic_payouts_enabled'] ?? $this->payout->automatic_payouts_enabled);
                $this->payout->save();
            }

            if (array_key_exists('onboarding_enabled', $validated)) {
                $this->worker->onboarding_enabled = (bool) $validated['onboarding_enabled'];
                $this->worker->require_training = (bool) ($validated['require_training'] ?? $this->worker->require_training);
                $this->worker->auto_approve_documents = (bool) ($validated['auto_approve_documents'] ?? $this->worker->auto_approve_documents);
                $this->worker->auto_approve_clean_shifts = (bool) ($validated['auto_approve_clean_shifts'] ?? $this->worker->auto_approve_clean_shifts);
                $this->worker->missed_checkout_grace_minutes = (int) ($validated['missed_checkout_grace_minutes'] ?? $this->worker->missed_checkout_grace_minutes);
                $this->worker->checkout_reminder_minutes = (int) ($validated['checkout_reminder_minutes'] ?? $this->worker->checkout_reminder_minutes);
                $this->worker->location_freshness_seconds = (int) ($validated['location_freshness_seconds'] ?? $this->worker->location_freshness_seconds);
                $this->worker->inactivity_offline_minutes = (int) ($validated['inactivity_offline_minutes'] ?? $this->worker->inactivity_offline_minutes);
                if (array_key_exists('default_lunch_start', $validated)) {
                    $this->worker->default_lunch_start = (string) $validated['default_lunch_start'];
                }
                if (array_key_exists('default_lunch_end', $validated)) {
                    $this->worker->default_lunch_end = (string) $validated['default_lunch_end'];
                }
                if (array_key_exists('default_working_hours', $validated) && is_array($validated['default_working_hours'])) {
                    $this->worker->default_working_hours = $validated['default_working_hours'];
                }
                $this->worker->save();
            }

            if (array_key_exists('default_tax_mode', $validated)) {
                $this->pricing->tax_label = (string) ($validated['tax_label'] ?? $this->pricing->tax_label);
                $this->pricing->default_tax_mode = (string) $validated['default_tax_mode'];
                $this->pricing->default_tax_rate = (string) ($validated['default_tax_rate'] ?? $this->pricing->default_tax_rate);
                $this->pricing->platform_fee_type = (string) ($validated['platform_fee_type'] ?? $this->pricing->platform_fee_type);
                $this->pricing->platform_fee_amount = (string) ($validated['platform_fee_amount'] ?? $this->pricing->platform_fee_amount);
                $this->pricing->cancellation_fee_amount = (string) ($validated['cancellation_fee_amount'] ?? $this->pricing->cancellation_fee_amount);
                if (array_key_exists('payment_checkout_mode', $validated)) {
                    $this->pricing->payment_checkout_mode = (string) $validated['payment_checkout_mode'];
                }
                if (array_key_exists('payment_sdk_fallback_to_web', $validated)) {
                    $this->pricing->payment_sdk_fallback_to_web = (bool) $validated['payment_sdk_fallback_to_web'];
                }
                if (array_key_exists('payment_return_url_prefix', $validated)) {
                    $prefix = trim((string) ($validated['payment_return_url_prefix'] ?? ''));
                    $this->pricing->payment_return_url_prefix = $prefix !== '' ? $prefix : null;
                }
                $this->pricing->rounding_mode = (string) ($validated['rounding_mode'] ?? $this->pricing->rounding_mode);
                $this->pricing->minimum_booking_amount = (string) ($validated['minimum_booking_amount'] ?? $this->pricing->minimum_booking_amount);
                $this->pricing->base_hourly_rate = (string) ($validated['base_hourly_rate'] ?? $this->pricing->base_hourly_rate);
                if (array_key_exists('allowed_durations', $validated)) {
                    $parsedDurations = array_values(array_unique(array_filter(
                        array_map('intval', explode(',', (string) $validated['allowed_durations'])),
                        fn (int $m): bool => $m >= 15 && $m <= 720,
                    )));
                    sort($parsedDurations);
                    if ($parsedDurations !== []) {
                        $this->pricing->allowed_durations = $parsedDurations;
                    }
                }
                $this->pricing->surge_pricing_enabled = (bool) ($validated['surge_pricing_enabled'] ?? $this->pricing->surge_pricing_enabled);
                $this->pricing->max_surge_multiplier = (string) ($validated['max_surge_multiplier'] ?? $this->pricing->max_surge_multiplier);
                $this->pricing->allow_coupon_stacking = (bool) ($validated['allow_coupon_stacking'] ?? $this->pricing->allow_coupon_stacking);
                $this->pricing->save();

                Cache::forget('service_packs:active:v2');
            }

            if (array_key_exists('push_enabled', $validated)) {
                $this->notifications->push_enabled = (bool) $validated['push_enabled'];
                $this->notifications->sms_enabled = (bool) ($validated['sms_enabled'] ?? $this->notifications->sms_enabled);
                $this->notifications->realtime_enabled = (bool) ($validated['realtime_enabled'] ?? $this->notifications->realtime_enabled);
                $this->notifications->sms_fallback_for_offers = (bool) ($validated['sms_fallback_for_offers'] ?? $this->notifications->sms_fallback_for_offers);
                $this->notifications->save();
            }

            if (array_key_exists('mailer', $validated)) {
                $this->email->mailer = (string) $validated['mailer'];
                $this->email->host = (string) ($validated['host'] ?? '');
                $this->email->port = (int) ($validated['port'] ?? $this->email->port);
                $this->email->username = filled($validated['username'] ?? null) ? (string) $validated['username'] : null;
                if (filled($validated['password'] ?? null)) {
                    $this->email->password = (string) $validated['password'];
                }
                if (filled($validated['api_key'] ?? null)) {
                    $this->email->api_key = (string) $validated['api_key'];
                }
                $this->email->encryption = filled($validated['encryption'] ?? null) ? (string) $validated['encryption'] : null;
                $this->email->from_address = (string) ($validated['from_address'] ?? $this->email->from_address);
                $this->email->from_name = (string) ($validated['from_name'] ?? $this->email->from_name);
                $this->email->save();
            }

            if (array_key_exists('referrals_enabled', $validated)) {
                $this->referral->referrals_enabled = (bool) $validated['referrals_enabled'];
                $this->referral->customer_reward_amount = (string) ($validated['customer_reward_amount'] ?? $this->referral->customer_reward_amount);
                $this->referral->worker_reward_amount = (string) ($validated['worker_reward_amount'] ?? $this->referral->worker_reward_amount);
                $this->referral->min_booking_amount = (string) ($validated['min_booking_amount_referral'] ?? $this->referral->min_booking_amount);
                $this->referral->reward_currency = strtoupper((string) ($validated['reward_currency'] ?? $this->referral->reward_currency));
                $this->referral->save();
            }

            if (array_key_exists('storage_driver', $validated)) {
                $this->storage->driver = (string) $validated['storage_driver'];
                $this->storage->r2_account_id = (string) ($validated['r2_account_id'] ?? $this->storage->r2_account_id);
                $this->storage->r2_access_key_id = (string) ($validated['r2_access_key_id'] ?? $this->storage->r2_access_key_id);
                if (! empty($validated['r2_secret_access_key'])) {
                    $this->storage->r2_secret_access_key = (string) $validated['r2_secret_access_key'];
                }
                $this->storage->r2_bucket = (string) ($validated['r2_bucket'] ?? $this->storage->r2_bucket);
                $this->storage->r2_endpoint = (string) ($validated['r2_endpoint'] ?? $this->storage->r2_endpoint);
                $this->storage->r2_public_url = (string) ($validated['r2_public_url'] ?? $this->storage->r2_public_url);
                $this->storage->r2_use_path_style = (bool) ($validated['r2_use_path_style'] ?? $this->storage->r2_use_path_style);

                $this->storage->s3_access_key_id = (string) ($validated['s3_access_key_id'] ?? $this->storage->s3_access_key_id);
                if (! empty($validated['s3_secret_access_key'])) {
                    $this->storage->s3_secret_access_key = (string) $validated['s3_secret_access_key'];
                }
                $this->storage->s3_region = (string) ($validated['s3_region'] ?? $this->storage->s3_region);
                $this->storage->s3_bucket = (string) ($validated['s3_bucket'] ?? $this->storage->s3_bucket);
                $this->storage->s3_endpoint = (string) ($validated['s3_endpoint'] ?? $this->storage->s3_endpoint);
                $this->storage->s3_public_url = (string) ($validated['s3_public_url'] ?? $this->storage->s3_public_url);
                $this->storage->s3_use_path_style = (bool) ($validated['s3_use_path_style'] ?? $this->storage->s3_use_path_style);

                $this->storage->do_access_key_id = (string) ($validated['do_access_key_id'] ?? $this->storage->do_access_key_id);
                if (! empty($validated['do_secret_access_key'])) {
                    $this->storage->do_secret_access_key = (string) $validated['do_secret_access_key'];
                }
                $this->storage->do_region = (string) ($validated['do_region'] ?? $this->storage->do_region);
                $this->storage->do_bucket = (string) ($validated['do_bucket'] ?? $this->storage->do_bucket);
                $this->storage->do_endpoint = (string) ($validated['do_endpoint'] ?? $this->storage->do_endpoint);
                $this->storage->do_public_url = (string) ($validated['do_public_url'] ?? $this->storage->do_public_url);
                $this->storage->do_use_path_style = (bool) ($validated['do_use_path_style'] ?? $this->storage->do_use_path_style);
                $this->storage->save();
            }
        });

        activity('settings')
            ->causedBy($request->user())
            ->withProperties([
                'before' => $before,
                'after' => [
                    'general' => $this->general->toArray(),
                    'booking' => $this->booking->toArray(),
                ],
                'reason' => $validated['reason'] ?? null,
            ])
            ->log('Updated platform settings');
    }

    /**
     * @param  array<string, mixed>  $validated
     */
    public function updateSla(array $validated): void
    {
        DB::transaction(function () use ($validated): void {
            $this->sla->fill($validated);
            $this->sla->save();

            foreach (['grace_time_minutes', 'on_time_bonus_minor', 'late_penalty_minor', 'absent_penalty_minor', 'late_cancel_fee_minor', 'door_wait_minutes', 'max_earnings_date_range_days'] as $key) {
                if (array_key_exists($key, $validated)) {
                    $this->general->{$key} = (int) $validated[$key];
                }
            }
            $this->general->save();
        });
    }

    /**
     * @return list<array<string, mixed>>
     */
    private function apiCredentialSummaries(): array
    {
        $firebase = ApiCredential::forProvider('firebase');
        $twilio = ApiCredential::forProvider('twilio');
        $openExchangeRates = ApiCredential::forProvider('openexchangerates');

        return [
            $firebase?->safeSummary() ?? [
                'id' => null,
                'provider' => 'firebase',
                'name' => 'Firebase Cloud Messaging (FCM)',
                'description' => 'Upload your Firebase Admin SDK service account JSON to send push notifications to customer and worker mobile apps.',
                'is_active' => false,
                'has_credentials' => false,
                'meta' => [],
                'updated_at_formatted' => null,
            ],
            $twilio?->safeSummary() ?? [
                'id' => null,
                'provider' => 'twilio',
                'name' => 'Twilio SMS & OTP',
                'description' => 'Configure Twilio Account SID, Auth Token, and From Number for production SMS and OTP delivery.',
                'is_active' => false,
                'has_credentials' => false,
                'meta' => [],
                'updated_at_formatted' => null,
            ],
            $openExchangeRates?->safeSummary() ?? [
                'id' => null,
                'provider' => 'openexchangerates',
                'name' => 'OpenExchangeRates',
                'description' => 'Configure your OpenExchangeRates App ID to sync daily USD exchange rates for multi-currency payment gateways.',
                'is_active' => false,
                'has_credentials' => false,
                'meta' => [],
                'updated_at_formatted' => null,
            ],
        ];
    }

    private function syncBrandingAsset(
        UpdatePlatformSettingsRequest $request,
        string $field,
        string $removeField,
    ): void {
        $hasNewFile = $request->hasFile($field);
        $shouldRemove = $request->boolean($removeField);

        if (! $hasNewFile && ! $shouldRemove) {
            return;
        }

        $oldPath = $this->general->{$field};
        if (is_string($oldPath) && $oldPath !== '' && Storage::disk('public')->exists($oldPath)) {
            Storage::disk('public')->delete($oldPath);
        }

        $this->general->{$field} = $hasNewFile
            ? $request->file($field)->store('branding', 'public')
            : null;
    }
}
