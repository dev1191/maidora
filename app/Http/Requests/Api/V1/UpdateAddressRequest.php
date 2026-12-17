<?php

namespace App\Http\Requests\Api\V1;

use Illuminate\Foundation\Http\FormRequest;

class UpdateAddressRequest extends FormRequest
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
            'label' => ['sometimes', 'string', 'max:64'],
            'address_text' => ['sometimes', 'string', 'max:500'],
            'latitude' => ['sometimes', 'numeric', 'between:-90,90'],
            'longitude' => ['sometimes', 'numeric', 'between:-180,180'],
            'place_id' => ['sometimes', 'nullable', 'string', 'max:255'],
            'instructions' => ['sometimes', 'nullable', 'string', 'max:500'],
            'home_preferences' => ['sometimes', 'nullable', 'array'],
            'home_preferences.allow_charging' => ['sometimes', 'boolean'],
            'home_preferences.allow_water' => ['sometimes', 'boolean'],
            'home_preferences.allow_washroom' => ['sometimes', 'boolean'],
            'home_preferences.max_travel_distance_km' => ['sometimes', 'numeric', 'min:0', 'max:500'],
            'is_default' => ['sometimes', 'boolean'],
        ];
    }
}
