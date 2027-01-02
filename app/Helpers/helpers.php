<?php

declare(strict_types=1);

use App\Domain\Identity\Support\PermissionCatalog;
use App\Domain\Payment\Models\ExchangeRate;
use App\Enums\DateFormat;
use App\Enums\TimeFormat;
use App\Settings\GeneralSettings;
use Carbon\CarbonInterface;
use Illuminate\Support\Carbon;
use Illuminate\Support\Str;

if (! function_exists('is_demo')) {
    function is_demo(): bool
    {
        if (auth()->user()?->hasRole(PermissionCatalog::ROLE_SUPER_ADMIN)) {
            return false;
        }

        return (bool) config('app.is_demo', false);
    }
}

if (! function_exists('demo_mask_phone')) {
    function demo_mask_phone(?string $phone): ?string
    {
        if ($phone === null || trim($phone) === '') {
            return $phone;
        }

        if (! is_demo()) {
            return $phone;
        }

        $trimmed = trim($phone);
        $length = strlen($trimmed);

        if ($length <= 4) {
            return str_repeat('*', $length);
        }

        $prefix = str_starts_with($trimmed, '+') ? substr($trimmed, 0, min(4, $length - 2)) : substr($trimmed, 0, 2);
        $suffix = substr($trimmed, -2);
        $maskedLength = max(4, $length - strlen($prefix) - strlen($suffix));

        return $prefix.str_repeat('*', $maskedLength).$suffix;
    }
}

if (! function_exists('demo_mask_secret')) {
    function demo_mask_secret(?string $value): ?string
    {
        if ($value === null || trim($value) === '') {
            return $value;
        }

        if (! is_demo()) {
            return $value;
        }

        $trimmed = trim($value);
        $length = strlen($trimmed);

        if ($length <= 4) {
            return str_repeat('•', $length);
        }

        return '••••••••'.substr($trimmed, -4);
    }
}

if (! function_exists('demo_mask_email')) {
    function demo_mask_email(?string $email): ?string
    {
        if ($email === null || trim($email) === '') {
            return $email;
        }

        if (! is_demo()) {
            return $email;
        }

        $trimmed = trim($email);
        if (! str_contains($trimmed, '@')) {
            return str_repeat('*', max(4, strlen($trimmed)));
        }

        [$local, $domain] = explode('@', $trimmed, 2);
        $visible = substr($local, 0, min(2, strlen($local)));

        return $visible.'***@'.$domain;
    }
}

if (! function_exists('demo_mask_secret')) {
    function demo_mask_secret(?string $secret): ?string
    {
        if ($secret === null || trim($secret) === '') {
            return $secret;
        }

        if (! is_demo()) {
            return $secret;
        }

        $trimmed = trim($secret);
        $suffix = strlen($trimmed) > 4 ? substr($trimmed, -4) : '';

        return '••••••••'.$suffix;
    }
}

if (! function_exists('format_duration')) {
    function format_duration(int $minutes): string
    {
        if ($minutes < 60) {
            return $minutes.' '.($minutes === 1 ? 'min' : 'mins');
        }

        $hours = intdiv($minutes, 60);
        $remaining = $minutes % 60;
        $hourLabel = $hours.' '.($hours === 1 ? 'hour' : 'hours');

        if ($remaining === 0) {
            return $hourLabel;
        }

        return $hourLabel.' '.$remaining.' '.($remaining === 1 ? 'min' : 'mins');
    }
}

if (! function_exists('money_object')) {
    /**
     * Format a major-unit monetary amount as a v2 API Money object.
     *
     * @return array{amount_minor: int, currency: string}
     */
    function money_object(int|float|string $amount, ?string $currency = null): array
    {
        return [
            'amount_minor' => (int) round(((float) $amount) * 100),
            'currency' => strtoupper($currency ?: default_currency()),
        ];
    }
}

if (! function_exists('default_currency')) {
    /**
     * Resolve the platform default ISO 4217 currency code from GeneralSettings.
     */
    function default_currency(string $fallback = 'NPR'): string
    {
        try {
            $currency = app(GeneralSettings::class)->default_currency;
            $normalized = strtoupper(trim($currency));

            return $normalized !== '' ? $normalized : strtoupper(trim($fallback));
        } catch (Throwable) {
            return strtoupper(trim($fallback));
        }
    }
}

if (! function_exists('default_timezone')) {
    /**
     * Resolve the platform default timezone from GeneralSettings.
     */
    function default_timezone(string $fallback = 'UTC'): string
    {
        try {
            $timezone = trim((string) app(GeneralSettings::class)->default_timezone);

            return $timezone !== '' ? $timezone : $fallback;
        } catch (Throwable) {
            return $fallback;
        }
    }
}

if (! function_exists('currency_symbol')) {
    /**
     * Resolve the display symbol for an ISO 4217 currency code.
     * Falls back to the uppercase code for unmapped currencies.
     */
    function currency_symbol(string $code): string
    {
        $normalized = strtoupper(trim($code));

        return match ($normalized) {
            'INR' => '₹',
            'NPR' => 'Rs',
            'USD' => '$',
            'EUR' => '€',
            'GBP' => '£',
            'AUD' => 'A$',
            'CAD' => 'C$',
            default => $normalized,
        };
    }
}

if (! function_exists('format_money')) {
    /**
     * Format a monetary amount using the platform currency symbol, position,
     * and decimal separator configured in GeneralSettings.
     *
     * Glyph symbols (₹ $ € £) hug the amount; textual symbols and raw codes
     * (Rs, AED) are separated by a space.
     */
    function format_money(int|float|string $amount, ?string $currency = null): string
    {
        $numericAmount = is_numeric($amount) ? (float) $amount : 0.0;

        $code = strtoupper(trim((string) $currency));
        $code = $code !== '' ? $code : default_currency();
        $symbol = currency_symbol($code);

        $position = 'left';
        $useComma = false;

        try {
            $settings = app(GeneralSettings::class);
            $position = $settings->currency_position === 'right' ? 'right' : 'left';
            $useComma = $settings->currency_decimal_separator === 'comma';
        } catch (Throwable) {
            // Fall back to left / dot when settings are unavailable.
        }

        $decimalSeparator = $useComma ? ',' : '.';
        $thousandsSeparator = $useComma ? '.' : ',';
        $formatted = number_format($numericAmount, 2, $decimalSeparator, $thousandsSeparator);

        $spacer = preg_match('/[a-zA-Z]/', $symbol) === 1 ? ' ' : '';

        return $position === 'right'
            ? $formatted.$spacer.$symbol
            : $symbol.$spacer.$formatted;
    }
}

if (! function_exists('haversine_distance_meters')) {
    /**
     * Calculate the great-circle distance in meters between two GPS coordinates.
     */
    function haversine_distance_meters(float $lat1, float $lon1, float $lat2, float $lon2): int
    {
        $earthRadiusMeters = 6371000.0;

        $latDelta = deg2rad($lat2 - $lat1);
        $lonDelta = deg2rad($lon2 - $lon1);

        $a = sin($latDelta / 2) ** 2
            + cos(deg2rad($lat1)) * cos(deg2rad($lat2)) * sin($lonDelta / 2) ** 2;

        $c = 2 * atan2(sqrt($a), sqrt(max(0.0, 1.0 - $a)));

        return (int) round($earthRadiusMeters * $c);
    }
}

if (! function_exists('normalize_phone')) {
    /**
     * Normalize a phone number into E.164-like format.
     */
    function normalize_phone(string $phone, string $defaultCountryCode = '+977'): string
    {
        $cleaned = preg_replace('/[^\d+]/', '', trim($phone)) ?? '';
        if ($cleaned === '') {
            return '';
        }

        if (str_starts_with($cleaned, '00')) {
            $cleaned = '+'.substr($cleaned, 2);
        }

        if (str_starts_with($cleaned, '+')) {
            return $cleaned;
        }

        if (str_starts_with($cleaned, '0')) {
            $cleaned = ltrim($cleaned, '0');
        }

        $prefix = str_starts_with($defaultCountryCode, '+')
            ? $defaultCountryCode
            : '+'.$defaultCountryCode;

        $digitsOnlyPrefix = ltrim($prefix, '+');
        if (str_starts_with($cleaned, $digitsOnlyPrefix) && strlen($cleaned) > strlen($digitsOnlyPrefix) + 6) {
            return '+'.$cleaned;
        }

        return $prefix.$cleaned;
    }
}

if (! function_exists('booking_code')) {
    /**
     * Generate a short readable reference code (e.g. BK-20261130-A1B2C3).
     */
    function booking_code(string $prefix = 'BK'): string
    {
        return sprintf(
            '%s-%s-%s',
            strtoupper(trim($prefix)),
            now()->format('Ymd'),
            strtoupper(Str::random(6)),
        );
    }
}

if (! function_exists('mask_phone')) {
    /**
     * Mask all but the country prefix and last 4 digits of a phone number.
     */
    function mask_phone(?string $phone): ?string
    {
        if ($phone === null || trim($phone) === '') {
            return null;
        }

        $trimmed = trim($phone);
        $length = strlen($trimmed);
        if ($length <= 4) {
            return str_repeat('*', $length);
        }

        $visibleTail = substr($trimmed, -4);
        $prefixLength = str_starts_with($trimmed, '+') ? 4 : 0;
        $maskedLength = max(0, $length - 4 - $prefixLength);

        return substr($trimmed, 0, $prefixLength).str_repeat('*', $maskedLength).$visibleTail;
    }
}

if (! function_exists('format_date')) {
    /**
     * Format a date/timestamp using platform GeneralSettings date_format and default_timezone.
     */
    function format_date(CarbonInterface|string|null $value, ?string $format = null, ?string $timezone = null): ?string
    {
        if ($value === null || $value === '') {
            return null;
        }

        try {
            $settings = app(GeneralSettings::class);
            $resolvedFormat = $format ?: ($settings->date_format ?: DateFormat::Iso->value);
            $resolvedTimezone = $timezone ?: ($settings->default_timezone ?: config('app.timezone', 'UTC'));
        } catch (Throwable) {
            $resolvedFormat = $format ?: DateFormat::Iso->value;
            $resolvedTimezone = $timezone ?: config('app.timezone', 'UTC');
        }

        $carbon = $value instanceof CarbonInterface ? $value->copy() : Carbon::parse($value);

        return $carbon->setTimezone($resolvedTimezone)->format($resolvedFormat);
    }
}

if (! function_exists('format_time')) {
    /**
     * Format a time/timestamp using platform GeneralSettings time_format and default_timezone.
     */
    function format_time(CarbonInterface|string|null $value, ?string $format = null, ?string $timezone = null): ?string
    {
        if ($value === null || $value === '') {
            return null;
        }

        try {
            $settings = app(GeneralSettings::class);
            $resolvedFormat = $format ?: ($settings->time_format ?: TimeFormat::Hour12->value);
            $resolvedTimezone = $timezone ?: ($settings->default_timezone ?: config('app.timezone', 'UTC'));
        } catch (Throwable) {
            $resolvedFormat = $format ?: TimeFormat::Hour12->value;
            $resolvedTimezone = $timezone ?: config('app.timezone', 'UTC');
        }

        $carbon = $value instanceof CarbonInterface ? $value->copy() : Carbon::parse($value);

        return $carbon->setTimezone($resolvedTimezone)->format($resolvedFormat);
    }
}

if (! function_exists('format_datetime')) {
    /**
     * Format a date & time using platform GeneralSettings date_format, time_format, and default_timezone.
     */
    function format_datetime(
        CarbonInterface|string|null $value,
        ?string $dateFormat = null,
        ?string $timeFormat = null,
        ?string $timezone = null,
    ): ?string {
        $date = format_date($value, $dateFormat, $timezone);
        $time = format_time($value, $timeFormat, $timezone);

        if ($date === null || $time === null) {
            return $date ?? $time;
        }

        return "{$date} {$time}";
    }
}

if (! function_exists('payment_reference_id')) {
    /**
     * Generate a unique payment gateway reference id.
     *
     * Razorpay payment links and PayPal purchase units both require a
     * globally unique reference_id per checkout attempt. Deriving it only
     * from the payment id is unsafe because auto-increment ids can be reused
     * after a row is deleted, causing "already exists" errors from the provider.
     *
     * Format: {prefix}_{paymentId}_{random}  (paymentId omitted when null)
     *
     * @param  string  $prefix  Gateway-namespace prefix, e.g. 'pay'.
     * @param  int|null  $paymentId  Optional payment id for traceability.
     * @param  int  $length  Length of the lowercase random suffix.
     */
    function payment_reference_id(string $prefix = 'pay', ?int $paymentId = null, int $length = 10): string
    {
        $base = strtolower(trim($prefix));
        if ($paymentId !== null) {
            $base .= '_'.(int) $paymentId;
        }

        return $base.'_'.Str::lower(Str::random($length));
    }
}

if (! function_exists('convert_currency')) {
    /**
     * Convert an amount between currencies using the synced exchange_rates table.
     * Falls back to the original amount if no rate is available yet.
     */
    function convert_currency(float $amount, string $from, string $to): float
    {
        $converted = ExchangeRate::convert($amount, $from, $to);

        return $converted ?? round($amount, 2);
    }
}
