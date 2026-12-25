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
            'quote_id' => ['sometimes', 'uuid'],
            'duration_minutes' => ['nullable', 'integer', 'min:30', 'max:480'],
            'address_id' => ['nullable', 'integer'],
            'scheduled_start_at' => ['nullable', 'date'],
            'customer_pack_id' => ['nullable', 'integer', 'exists:customer_packs,id'],
            'preferred_worker_id' => ['nullable', 'integer', 'exists:worker_profiles,id'],
            'notes' => ['nullable', 'string', 'max:1000'],
            'payment' => ['sometimes', 'array'],
            'payment.method' => ['sometimes', 'string', 'in:cash,online,pack,credit'],
            'payment.customer_pack_id' => ['sometimes', 'integer', 'exists:customer_packs,id'],
            'payment.use_credit' => ['sometimes', 'boolean'],
            'idempotency_key' => ['nullable', 'string', 'max:128'],
        ];
    }
}
