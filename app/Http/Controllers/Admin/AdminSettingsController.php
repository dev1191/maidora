<?php

namespace App\Http\Controllers\Admin;

use App\Domain\Payment\Models\PaymentGateway;
use App\Enums\DateFormat;
use App\Enums\TimeFormat;
use App\Http\Controllers\Controller;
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
use App\Settings\WorkerSettings;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;
use Nnjeim\World\Models\Currency;
use Nnjeim\World\Models\Timezone;
use Throwable;

class AdminSettingsController extends Controller
{
    public function edit(
        GeneralSettings $general,
        BookingSettings $booking,
        PayoutSettings $payout,
        WorkerSettings $worker,
        PricingSettings $pricing,
        NotificationSettings $notifications,
        EmailSettings $email,
        ReferralSettings $referral,
        OperationsSlaSettings $sla,
    ): Response {
        Gate::authorize('settings.manage');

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

        return Inertia::render('admin/settings/index', [
            'operations_sla' => [
                'dispatch_searching_alert_minutes' => $sla->dispatch_searching_alert_minutes,
                'ticket_high_priority_response_minutes' => $sla->ticket_high_priority_response_minutes,
                'ticket_normal_response_minutes' => $sla->ticket_normal_response_minutes,
                'worker_verification_review_hours' => $sla->worker_verification_review_hours,
                'safety_issue_acknowledge_minutes' => $sla->safety_issue_acknowledge_minutes,
                'finance_exception_review_hours' => $sla->finance_exception_review_hours,
                'grace_time_minutes' => $general->grace_time_minutes,
                'on_time_bonus_minor' => $general->on_time_bonus_minor,
                'late_penalty_minor' => $general->late_penalty_minor,
                'absent_penalty_minor' => $general->absent_penalty_minor,
                'late_cancel_fee_minor' => $general->late_cancel_fee_minor,
                'door_wait_minutes' => $general->door_wait_minutes,
                'max_earnings_date_range_days' => $general->max_earnings_date_range_days,
            ],
            'timezones' => $timezones,
            'currencies' => $currencies,
            'dateFormats' => DateFormat::options(),
            'timeFormats' => TimeFormat::options(),
            'general' => [
                'platform_name' => $general->platform_name,
                'tagline' => $general->tagline,
                'support_email' => demo_mask_email($general->support_email),
                'support_phone' => demo_mask_phone($general->support_phone),
                'default_timezone' => $general->default_timezone,
                'default_currency' => $general->default_currency,
                'currency_position' => $general->currency_position,
                'currency_decimal_separator' => $general->currency_decimal_separator,
                'date_format' => $general->date_format,
                'time_format' => $general->time_format,
                'maintenance_mode' => $general->maintenance_mode,
                'maintenance_text' => $general->maintenance_text,
                'android_app_url' => $general->android_app_url ?? '',
                'ios_app_url' => $general->ios_app_url ?? '',
                'light_logo_url' => $general->light_logo ? Storage::disk('public')->url($general->light_logo) : null,
                'dark_logo_url' => $general->dark_logo ? Storage::disk('public')->url($general->dark_logo) : null,
                'favicon_url' => $general->favicon ? Storage::disk('public')->url($general->favicon) : null,
            ],
            'booking' => [
                'min_lead_time_minutes' => $booking->min_lead_time_minutes,
                'cancellation_cutoff_minutes' => $booking->cancellation_cutoff_minutes,
                'reschedule_cutoff_minutes' => $booking->reschedule_cutoff_minutes,
                'offer_expiry_seconds' => $booking->offer_expiry_seconds,
                'max_dispatch_rounds' => $booking->max_dispatch_rounds,
                'quote_expiry_minutes' => $booking->quote_expiry_minutes,
            ],
            'payout' => [
                'payouts_enabled' => $payout->payouts_enabled,
                'payout_mode' => $payout->payout_mode,
                'payout_schedule' => $payout->payout_schedule,
                'payout_day_of_week' => $payout->payout_day_of_week,
                'minimum_payout_amount' => $payout->minimum_payout_amount,
                'payout_currency' => $payout->payout_currency,
                'default_payout_method' => $payout->default_payout_method,
                'allowed_payout_methods' => $payout->allowed_payout_methods,
                'earning_hold_hours' => $payout->earning_hold_hours,
                'platform_payout_fee' => $payout->platform_payout_fee,
                'automatic_payouts_enabled' => $payout->automatic_payouts_enabled,
            ],
            'worker' => [
                'onboarding_enabled' => $worker->onboarding_enabled,
                'require_training' => $worker->require_training,
                'auto_approve_documents' => $worker->auto_approve_documents,
                'location_freshness_seconds' => $worker->location_freshness_seconds,
                'inactivity_offline_minutes' => $worker->inactivity_offline_minutes,
            ],
            'pricing' => [
                'tax_label' => $pricing->tax_label,
                'default_tax_mode' => $pricing->default_tax_mode,
                'default_tax_rate' => $pricing->default_tax_rate,
                'platform_fee_type' => $pricing->platform_fee_type,
                'platform_fee_amount' => $pricing->platform_fee_amount,
                'cancellation_fee_amount' => $pricing->cancellation_fee_amount,
                'rounding_mode' => $pricing->rounding_mode,
                'minimum_booking_amount' => $pricing->minimum_booking_amount,
                'base_hourly_rate' => $pricing->base_hourly_rate,
                'allowed_durations' => implode(', ', $pricing->allowed_durations ?: [60, 90, 120, 180]),
                'surge_pricing_enabled' => $pricing->surge_pricing_enabled,
                'max_surge_multiplier' => $pricing->max_surge_multiplier,
                'allow_coupon_stacking' => $pricing->allow_coupon_stacking,
            ],
            'notifications' => [
                'push_enabled' => $notifications->push_enabled,
                'sms_enabled' => $notifications->sms_enabled,
                'realtime_enabled' => $notifications->realtime_enabled,
                'sms_fallback_for_offers' => $notifications->sms_fallback_for_offers,
            ],
            'email' => [
                'mailer' => $email->mailer,
                'host' => $email->host,
                'port' => $email->port,
                'username' => demo_mask_email($email->username) ?? '',
                'password' => '',
                'has_password' => filled($email->password),
                'encryption' => $email->encryption ?? 'tls',
                'from_address' => demo_mask_email($email->from_address) ?? $email->from_address,
                'from_name' => $email->from_name,
                'api_key' => '',
                'has_api_key' => filled($email->api_key),
            ],
            'referral' => [
                'referrals_enabled' => $referral->referrals_enabled,
                'customer_reward_amount' => $referral->customer_reward_amount,
                'worker_reward_amount' => $referral->worker_reward_amount,
                'min_booking_amount_referral' => $referral->min_booking_amount,
                'reward_currency' => $referral->reward_currency,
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
                    'credential_fields' => $gateway->credentialFields(),
                    'credentials' => $gateway->safeCredentialsForAdmin(),
                ])
                ->all(),
            'apiCredentials' => $this->apiCredentialSummaries(),
        ]);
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

    public function update(
        UpdatePlatformSettingsRequest $request,
        GeneralSettings $general,
        BookingSettings $booking,
        PayoutSettings $payout,
        WorkerSettings $worker,
        PricingSettings $pricing,
        NotificationSettings $notifications,
        EmailSettings $email,
        ReferralSettings $referral,
    ): RedirectResponse {
        Gate::authorize('settings.manage');

        $validated = $request->validated();

        $before = [
            'general' => $general->toArray(),
            'booking' => $booking->toArray(),
        ];

        $general->platform_name = (string) $validated['platform_name'];
        $general->tagline = (string) $validated['tagline'];
        $general->support_email = (string) $validated['support_email'];
        $general->support_phone = (string) $validated['support_phone'];
        $general->default_timezone = (string) $validated['default_timezone'];
        $general->default_currency = strtoupper((string) $validated['default_currency']);
        $general->currency_position = (string) ($validated['currency_position'] ?? $general->currency_position);
        $general->currency_decimal_separator = (string) ($validated['currency_decimal_separator'] ?? $general->currency_decimal_separator);
        $general->date_format = (string) $validated['date_format'];
        $general->time_format = (string) $validated['time_format'];
        $general->maintenance_mode = (bool) $validated['maintenance_mode'];
        $general->maintenance_text = (string) $validated['maintenance_text'];
        $general->android_app_url = filled($validated['android_app_url'] ?? null) ? (string) $validated['android_app_url'] : null;
        $general->ios_app_url = filled($validated['ios_app_url'] ?? null) ? (string) $validated['ios_app_url'] : null;
        $this->syncBrandingAsset($request, $general, 'light_logo', 'remove_light_logo');
        $this->syncBrandingAsset($request, $general, 'dark_logo', 'remove_dark_logo');
        $this->syncBrandingAsset($request, $general, 'favicon', 'remove_favicon');
        $general->save();

        $booking->min_lead_time_minutes = (int) $validated['min_lead_time_minutes'];
        $booking->cancellation_cutoff_minutes = (int) $validated['cancellation_cutoff_minutes'];
        $booking->reschedule_cutoff_minutes = (int) $validated['reschedule_cutoff_minutes'];
        $booking->offer_expiry_seconds = (int) $validated['offer_expiry_seconds'];
        $booking->max_dispatch_rounds = (int) $validated['max_dispatch_rounds'];
        $booking->quote_expiry_minutes = (int) $validated['quote_expiry_minutes'];
        $booking->save();

        if (array_key_exists('payouts_enabled', $validated)) {
            $payout->payouts_enabled = (bool) $validated['payouts_enabled'];
            $payout->payout_mode = (string) ($validated['payout_mode'] ?? $payout->payout_mode);
            $payout->payout_schedule = (string) ($validated['payout_schedule'] ?? $payout->payout_schedule);
            $payout->payout_day_of_week = isset($validated['payout_day_of_week']) ? (int) $validated['payout_day_of_week'] : null;
            $payout->minimum_payout_amount = (string) ($validated['minimum_payout_amount'] ?? $payout->minimum_payout_amount);
            $payout->payout_currency = strtoupper((string) ($validated['payout_currency'] ?? $payout->payout_currency));
            $payout->default_payout_method = (string) ($validated['default_payout_method'] ?? $payout->default_payout_method);
            $payout->allowed_payout_methods = $validated['allowed_payout_methods'] ?? $payout->allowed_payout_methods;
            $payout->earning_hold_hours = (int) ($validated['earning_hold_hours'] ?? $payout->earning_hold_hours);
            $payout->platform_payout_fee = (string) ($validated['platform_payout_fee'] ?? $payout->platform_payout_fee);
            $payout->automatic_payouts_enabled = (bool) ($validated['automatic_payouts_enabled'] ?? $payout->automatic_payouts_enabled);
            $payout->save();
        }

        if (array_key_exists('onboarding_enabled', $validated)) {
            $worker->onboarding_enabled = (bool) $validated['onboarding_enabled'];
            $worker->require_training = (bool) ($validated['require_training'] ?? $worker->require_training);
            $worker->auto_approve_documents = (bool) ($validated['auto_approve_documents'] ?? $worker->auto_approve_documents);
            $worker->location_freshness_seconds = (int) ($validated['location_freshness_seconds'] ?? $worker->location_freshness_seconds);
            $worker->inactivity_offline_minutes = (int) ($validated['inactivity_offline_minutes'] ?? $worker->inactivity_offline_minutes);
            $worker->save();
        }

        if (array_key_exists('default_tax_mode', $validated)) {
            $pricing->tax_label = (string) ($validated['tax_label'] ?? $pricing->tax_label);
            $pricing->default_tax_mode = (string) $validated['default_tax_mode'];
            $pricing->default_tax_rate = (string) ($validated['default_tax_rate'] ?? $pricing->default_tax_rate);
            $pricing->platform_fee_type = (string) ($validated['platform_fee_type'] ?? $pricing->platform_fee_type);
            $pricing->platform_fee_amount = (string) ($validated['platform_fee_amount'] ?? $pricing->platform_fee_amount);
            $pricing->cancellation_fee_amount = (string) ($validated['cancellation_fee_amount'] ?? $pricing->cancellation_fee_amount);
            $pricing->rounding_mode = (string) ($validated['rounding_mode'] ?? $pricing->rounding_mode);
            $pricing->minimum_booking_amount = (string) ($validated['minimum_booking_amount'] ?? $pricing->minimum_booking_amount);
            $pricing->base_hourly_rate = (string) ($validated['base_hourly_rate'] ?? $pricing->base_hourly_rate);
            if (array_key_exists('allowed_durations', $validated)) {
                $parsedDurations = array_values(array_unique(array_filter(
                    array_map('intval', explode(',', (string) $validated['allowed_durations'])),
                    fn (int $m): bool => $m >= 15 && $m <= 720,
                )));
                sort($parsedDurations);
                if ($parsedDurations !== []) {
                    $pricing->allowed_durations = $parsedDurations;
                }
            }
            $pricing->surge_pricing_enabled = (bool) ($validated['surge_pricing_enabled'] ?? $pricing->surge_pricing_enabled);
            $pricing->max_surge_multiplier = (string) ($validated['max_surge_multiplier'] ?? $pricing->max_surge_multiplier);
            $pricing->allow_coupon_stacking = (bool) ($validated['allow_coupon_stacking'] ?? $pricing->allow_coupon_stacking);
            $pricing->save();
        }

        if (array_key_exists('push_enabled', $validated)) {
            $notifications->push_enabled = (bool) $validated['push_enabled'];
            $notifications->sms_enabled = (bool) ($validated['sms_enabled'] ?? $notifications->sms_enabled);
            $notifications->realtime_enabled = (bool) ($validated['realtime_enabled'] ?? $notifications->realtime_enabled);
            $notifications->sms_fallback_for_offers = (bool) ($validated['sms_fallback_for_offers'] ?? $notifications->sms_fallback_for_offers);
            $notifications->save();
        }

        if (array_key_exists('mailer', $validated)) {
            $email->mailer = (string) $validated['mailer'];
            $email->host = (string) ($validated['host'] ?? '');
            $email->port = (int) ($validated['port'] ?? $email->port);
            $email->username = filled($validated['username'] ?? null) ? (string) $validated['username'] : null;
            if (filled($validated['password'] ?? null)) {
                $email->password = (string) $validated['password'];
            }
            if (filled($validated['api_key'] ?? null)) {
                $email->api_key = (string) $validated['api_key'];
            }
            $email->encryption = filled($validated['encryption'] ?? null) ? (string) $validated['encryption'] : null;
            $email->from_address = (string) ($validated['from_address'] ?? $email->from_address);
            $email->from_name = (string) ($validated['from_name'] ?? $email->from_name);
            $email->save();
        }

        if (array_key_exists('referrals_enabled', $validated)) {
            $referral->referrals_enabled = (bool) $validated['referrals_enabled'];
            $referral->customer_reward_amount = (string) ($validated['customer_reward_amount'] ?? $referral->customer_reward_amount);
            $referral->worker_reward_amount = (string) ($validated['worker_reward_amount'] ?? $referral->worker_reward_amount);
            $referral->min_booking_amount = (string) ($validated['min_booking_amount_referral'] ?? $referral->min_booking_amount);
            $referral->reward_currency = strtoupper((string) ($validated['reward_currency'] ?? $referral->reward_currency));
            $referral->save();
        }

        activity('settings')
            ->causedBy($request->user())
            ->withProperties([
                'before' => $before,
                'after' => [
                    'general' => $general->toArray(),
                    'booking' => $booking->toArray(),
                ],
                'reason' => $validated['reason'] ?? null,
            ])
            ->log('Updated platform settings');

        return back()->with('success', 'Platform settings updated successfully.');
    }

    private function syncBrandingAsset(
        UpdatePlatformSettingsRequest $request,
        GeneralSettings $general,
        string $field,
        string $removeField,
    ): void {
        $hasNewFile = $request->hasFile($field);
        $shouldRemove = $request->boolean($removeField);

        if (! $hasNewFile && ! $shouldRemove) {
            return;
        }

        $oldPath = $general->{$field};
        if (is_string($oldPath) && $oldPath !== '' && Storage::disk('public')->exists($oldPath)) {
            Storage::disk('public')->delete($oldPath);
        }

        $general->{$field} = $hasNewFile
            ? $request->file($field)->store('branding', 'public')
            : null;
    }

    public function updateSla(Request $request, OperationsSlaSettings $sla, GeneralSettings $general): RedirectResponse
    {
        Gate::authorize('settings.manage');

        $validated = $request->validate([
            'dispatch_searching_alert_minutes' => ['required', 'integer', 'min:1'],
            'ticket_high_priority_response_minutes' => ['required', 'integer', 'min:1'],
            'ticket_normal_response_minutes' => ['required', 'integer', 'min:1'],
            'worker_verification_review_hours' => ['required', 'integer', 'min:1'],
            'safety_issue_acknowledge_minutes' => ['required', 'integer', 'min:1'],
            'finance_exception_review_hours' => ['required', 'integer', 'min:1'],
            'grace_time_minutes' => ['sometimes', 'integer', 'min:0'],
            'on_time_bonus_minor' => ['sometimes', 'integer', 'min:0'],
            'late_penalty_minor' => ['sometimes', 'integer', 'min:0'],
            'absent_penalty_minor' => ['sometimes', 'integer', 'min:0'],
            'late_cancel_fee_minor' => ['sometimes', 'integer', 'min:0'],
            'door_wait_minutes' => ['sometimes', 'integer', 'min:0'],
            'max_earnings_date_range_days' => ['sometimes', 'integer', 'min:1', 'max:3650'],
        ]);

        $sla->fill($validated);
        $sla->save();

        foreach (['grace_time_minutes', 'on_time_bonus_minor', 'late_penalty_minor', 'absent_penalty_minor', 'late_cancel_fee_minor', 'door_wait_minutes', 'max_earnings_date_range_days'] as $key) {
            if (array_key_exists($key, $validated)) {
                $general->{$key} = (int) $validated[$key];
            }
        }
        $general->save();

        return back()->with('success', 'Operations SLA settings updated.');
    }
}
