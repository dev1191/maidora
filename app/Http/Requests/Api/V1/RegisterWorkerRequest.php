<?php

namespace App\Http\Requests\Api\V1;

use Illuminate\Foundation\Http\FormRequest;

class RegisterWorkerRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    protected function prepareForValidation(): void
    {
        if (is_string($this->input('referral_code'))) {
            $this->merge([
                'referral_code' => strtoupper(trim($this->input('referral_code'))),
            ]);
        }
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:120'],
            'display_name' => ['nullable', 'string', 'max:120'],
            'phone' => ['required', 'string', 'max:32'],
            'email' => ['nullable', 'email', 'max:255', 'unique:users,email'],
            'password' => ['nullable', 'string', 'min:8'],
            'home_zone_id' => ['nullable', 'integer', 'exists:service_zones,id'],
            'referral_code' => ['nullable', 'string', 'max:32', 'exists:referral_codes,code'],
            'device_name' => ['nullable', 'string', 'max:100'],
        ];
    }
}
