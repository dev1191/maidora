<?php

namespace App\Http\Requests\Api\V1;

use Illuminate\Foundation\Http\FormRequest;

class CompleteServiceRequest extends FormRequest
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
            'completion_code' => ['required', 'string', 'regex:/^\d{4}$/'],
            'checklist_snapshot' => ['nullable', 'array'],
            'proof_paths' => ['nullable', 'array'],
            'proof_paths.*' => ['string', 'max:255'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'completion_code.required' => 'invalid_completion_code',
            'completion_code.regex' => 'invalid_completion_code',
        ];
    }
}
