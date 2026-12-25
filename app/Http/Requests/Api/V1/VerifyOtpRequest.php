<?php

namespace App\Http\Requests\Api\V1;

use App\Enums\AppTypeEnum;
use App\Enums\OtpPurpose;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class VerifyOtpRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'phone' => ['required', 'string', 'max:32'],
            'email' => ['required_if:purpose,registration', 'email', 'max:255'],
            'code' => ['required', 'string', 'digits:6'],
            'purpose' => ['nullable', Rule::enum(OtpPurpose::class)],
            'app_type' => ['required', Rule::enum(AppTypeEnum::class)],
            'device_name' => ['nullable', 'string', 'max:100'],
        ];
    }

    public function purpose(): OtpPurpose
    {
        $raw = $this->input('purpose');

        return is_string($raw) ? OtpPurpose::from($raw) : OtpPurpose::Login;
    }

    public function appType(): AppTypeEnum
    {
        return AppTypeEnum::from($this->input('app_type', 'customer'));
    }
}
