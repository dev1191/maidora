<?php

namespace App\Http\Requests\Api\V1;

use App\Enums\OtpPurpose;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class RequestOtpRequest extends FormRequest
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
            'purpose' => ['nullable', Rule::enum(OtpPurpose::class)],
        ];
    }

    public function purpose(): OtpPurpose
    {
        $raw = $this->input('purpose');

        return is_string($raw) ? OtpPurpose::from($raw) : OtpPurpose::Login;
    }
}
