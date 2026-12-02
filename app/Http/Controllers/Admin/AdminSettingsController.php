<?php

namespace App\Http\Controllers\Admin;

use App\Domain\Payment\Models\PaymentGateway;
use App\Enums\DateFormat;
use App\Enums\TimeFormat;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\UpdatePlatformSettingsRequest;
use App\Models\ApiCredential;
use App\Settings\BookingSettings;
use App\Settings\GeneralSettings;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;
use Nnjeim\World\Models\Currency;
use Nnjeim\World\Models\Timezone;
use Throwable;

class AdminSettingsController extends Controller
{
    public function edit(GeneralSettings $general, BookingSettings $booking): Response
    {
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
                'date_format' => $general->date_format,
                'time_format' => $general->time_format,
                'maintenance_mode' => $general->maintenance_mode,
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
        ];
    }

    public function update(
        UpdatePlatformSettingsRequest $request,
        GeneralSettings $general,
        BookingSettings $booking,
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
        $general->date_format = (string) $validated['date_format'];
        $general->time_format = (string) $validated['time_format'];
        $general->maintenance_mode = (bool) $validated['maintenance_mode'];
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
}
