<?php

namespace App\Http\Requests\Api\V1;

use Illuminate\Foundation\Http\FormRequest;

class CreateBookingRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user() !== null;
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'quote_id' => ['required', 'uuid'],
            'address_id' => ['nullable', 'integer'],
            'scheduled_start_at' => ['nullable', 'date'],
            'customer_pack_id' => ['nullable', 'integer', 'exists:customer_packs,id'],
            'preferred_worker_id' => ['nullable', 'integer', 'exists:worker_profiles,id'],
            'idempotency_key' => ['nullable', 'string', 'max:128'],
        ];
    }
}
