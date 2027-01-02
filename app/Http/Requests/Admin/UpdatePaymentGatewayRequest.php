<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;

class UpdatePaymentGatewayRequest extends FormRequest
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
            'is_active' => ['required', 'boolean'],
            'is_test_mode' => ['required', 'boolean'],
            'sort_order' => ['required', 'integer', 'min:0', 'max:100'],
            'supported_currencies' => ['sometimes', 'nullable', 'string', 'max:512'],
            'checkout_mode' => ['sometimes', 'nullable', 'string', 'in:web,sdk'],
            'merchant_country_code' => ['sometimes', 'nullable', 'string', 'size:2'],
            'merchant_identifier' => ['sometimes', 'nullable', 'string', 'max:150'],
            'merchant_id' => ['sometimes', 'nullable', 'string', 'max:150'],
            'google_pay_enabled' => ['sometimes', 'boolean'],
            'apple_pay_enabled' => ['sometimes', 'boolean'],
            'credentials' => ['nullable', 'array'],
            'credentials.*' => ['nullable', 'string', 'max:512'],
        ];
    }
}
