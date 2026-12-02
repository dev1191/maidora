<?php

namespace App\Http\Requests\Admin;

use App\Enums\DateFormat;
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
            'date_format' => ['required', 'string', Rule::enum(DateFormat::class)],
            'time_format' => ['required', 'string', Rule::enum(TimeFormat::class)],
            'maintenance_mode' => ['required', 'boolean'],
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
            'reason' => ['nullable', 'string', 'max:255'],
        ];
    }
}
