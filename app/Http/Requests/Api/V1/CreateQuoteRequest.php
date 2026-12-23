<?php

namespace App\Http\Requests\Api\V1;

use App\Enums\BookingType;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class CreateQuoteRequest extends FormRequest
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
            'address_id' => ['nullable', 'integer', 'required_without_all:latitude,longitude'],
            'latitude' => ['nullable', 'numeric', 'between:-90,90', 'required_with:longitude'],
            'longitude' => ['nullable', 'numeric', 'between:-180,180', 'required_with:latitude'],
            'booking_type' => ['required', Rule::enum(BookingType::class)],
            'service_package_id' => ['nullable', 'integer', 'exists:service_packages,id', 'required_without:duration_minutes'],
            'duration_minutes' => ['nullable', 'integer', 'min:30', 'max:480', 'required_without:service_package_id'],
            'addon_ids' => ['sometimes', 'array'],
            'addon_ids.*' => ['integer', 'distinct'],
            'coupon_code' => ['nullable', 'string', 'max:64'],
            'customer_pack_id' => ['nullable', 'integer', 'exists:customer_packs,id'],
            'preferred_worker_id' => ['nullable', 'integer', 'exists:worker_profiles,id'],
            'idempotency_key' => ['nullable', 'string', 'max:128'],
        ];
    }
}
