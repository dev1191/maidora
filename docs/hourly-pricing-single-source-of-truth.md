# Implementation Plan: Single Source of Truth for Hourly Pricing

## Goal

Keep **Admin Settings**, **v2 Mobile API (`GET /api/v1/instant/quote`)**, and **Website (`home.tsx` Hero & Pricing)** completely in sync using linear hourly pricing (`($minutes / 60) * $baseHourlyRate`).

---

## Status of Each Step

### Step 1 — Backend Settings (Done)

- `app/Settings/PricingSettings.php`: `public string $base_hourly_rate = '199.00';`
- `database/settings/2026_12_20_224800_add_base_hourly_rate_to_pricing_settings.php`: seeds `pricing.base_hourly_rate` (`'199.00'`)
- `app/Http/Requests/Admin/UpdatePlatformSettingsRequest.php`: validates `'base_hourly_rate' => ['sometimes', 'numeric', 'min:0']`
- `app/Http/Controllers/Admin/AdminSettingsController.php`: exposes and saves `base_hourly_rate`
- `resources/js/pages/admin/settings/partials/pricing.tsx`: **Base Hourly Rate** input
- `resources/js/pages/admin/settings/index.tsx`: save toast notifications (`sonner`)

### Step 2 — v2 Mobile API (`GET /api/v1/instant/quote`) (Done)

- `app/Http/Controllers/Api/V1/V2HomeController.php`:
    - Reads `base_hourly_rate` from `PricingSettings` (fallback `199`)
    - Reads `default_currency` from `GeneralSettings` (fallback `'INR'`)
    - Returns linear hourly prices for `[60, 90, 120, 180]` minutes:
        - `60 min` → `1×`
        - `90 min` → `1.5×`
        - `120 min` → `2×`
        - `180 min` → `3×`

### Step 3 — Website Home Page (Done)

- `app/Domain/Content/Actions/GetWebsiteHomeDataAction.php`:
    - Reads `base_hourly_rate` from `PricingSettings`
    - Derives `currencySymbol` from `GeneralSettings::$default_currency`
    - Fetches `faqs` with `->limit(8)`
- `resources/js/pages/website/home.tsx`:
    - Uses `[60, 90, 120, 180]` min with linear multipliers (`1`, `1.5`, `2`, `3`)
    - Fallback `hourlyRate = 199`
    - Shares the same `durationOptions` across both `HeroSection` and `PricingSection`

---

## Optional Future Enhancement

If you want allowed durations (`[60, 90, 120, 180]`), lunch window (`13:00–14:00`), or operating hours (`07:00–20:00`) editable in Admin without code changes:

- Add `allowed_durations`, `instant_open_hour`, `instant_close_hour`, and `instant_lunch_hour` to `BookingSettings` or `PricingSettings` with a settings migration.
- Read those values in both `V2HomeController::instantQuote()` and `GetWebsiteHomeDataAction::execute()`.

---

## Verification

1. Run `php artisan migrate` to ensure `pricing.base_hourly_rate` exists.
2. Run `npm run build` to compile updated frontend assets.
3. Update **Base Hourly Rate** in **Admin → Settings → Pricing** and confirm:
    - `GET /api/v1/instant/quote` reflects the new rate and currency.
    - `/` (Home Hero & Pricing table) reflects the same linear prices.
