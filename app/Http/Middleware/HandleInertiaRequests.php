<?php

namespace App\Http\Middleware;

use App\Settings\AppearanceSettings;
use App\Settings\GeneralSettings;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Middleware;
use Throwable;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that's loaded on the first page visit.
     *
     * @see https://inertiajs.com/server-side-setup#root-template
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determines the current asset version.
     *
     * @see https://inertiajs.com/asset-versioning
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @see https://inertiajs.com/shared-data
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        $platformName = config('app.name', 'Maidora');
        $tagline = 'Care for Every Corner.';
        $appLinks = [
            'android_url' => null,
            'ios_url' => null,
        ];

        $branding = [
            'light_logo' => null,
            'dark_logo' => null,
            'favicon' => null,
        ];

        $appearance = [
            'primary_color' => '#14532d',
            'secondary_color' => '#f4f4f5',
            'radius' => '0.625rem',
            'theme' => 'system',
        ];

        $currency = [
            'code' => 'INR',
            'symbol' => '₹',
            'position' => 'left',
            'decimalSeparator' => 'dot',
        ];

        try {
            $settings = app(GeneralSettings::class);
            $platformName = $settings->platform_name ?: $platformName;
            $tagline = $settings->tagline ?: $tagline;
            $appLinks = [
                'android_url' => $settings->android_app_url ?: null,
                'ios_url' => $settings->ios_app_url ?: null,
            ];
            $branding = [
                'light_logo' => $settings->light_logo ? Storage::disk('public')->url($settings->light_logo) : null,
                'dark_logo' => $settings->dark_logo ? Storage::disk('public')->url($settings->dark_logo) : null,
                'favicon' => $settings->favicon ? Storage::disk('public')->url($settings->favicon) : null,
            ];

            $appearanceSettings = app(AppearanceSettings::class);
            $appearance = [
                'primary_color' => $appearanceSettings->primary_color,
                'secondary_color' => $appearanceSettings->secondary_color,
                'radius' => $appearanceSettings->radius,
                'theme' => $appearanceSettings->theme,
            ];

            $currencyCode = strtoupper(trim($settings->default_currency)) ?: 'INR';
            $currency = [
                'code' => $currencyCode,
                'symbol' => currency_symbol($currencyCode),
                'position' => $settings->currency_position === 'right' ? 'right' : 'left',
                'decimalSeparator' => $settings->currency_decimal_separator === 'comma' ? 'comma' : 'dot',
            ];
        } catch (Throwable) {
            // Fall back to config defaults before settings table is migrated.
        }

        $user = $request->user();

        $locale = app()->getLocale();

        return [
            ...parent::share($request),
            'name' => $platformName,
            'tagline' => $tagline,
            'locale' => $locale,
            'appLinks' => $appLinks,
            'branding' => $branding,
            'appearance' => $appearance,
            'currency' => $currency,
            'isDemo' => is_demo(),
            'auth' => [
                'user' => $user,
                'roles' => $user?->getRoleNames()->values()->all() ?? [],
                'permissions' => $user?->getAllPermissions()->pluck('name')->values()->all() ?? [],
            ],
            'flash' => [
                'success' => fn () => $request->session()->get('success'),
                'error' => fn () => $request->session()->get('error'),
            ],
            'notifications' => fn () => $user ? [
                'unread_count' => $user->unreadNotifications()->count(),
                'items' => $user->notifications()->latest()->limit(10)->get()->map(fn ($n): array => [
                    'id' => $n->id,
                    'title' => $n->data['title'] ?? 'Notification',
                    'message' => $n->data['message'] ?? '',
                    'url' => $n->data['url'] ?? null,
                    'read_at' => $n->read_at?->toIso8601String(),
                    'created_at' => $n->created_at?->diffForHumans(),
                ])->all(),
            ] : ['unread_count' => 0, 'items' => []],
            'sidebarOpen' => ! $request->hasCookie('sidebar_state') || $request->cookie('sidebar_state') === 'true',
        ];
    }
}
