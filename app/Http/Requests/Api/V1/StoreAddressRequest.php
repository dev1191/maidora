<?php

namespace App\Http\Requests\Api\V1;

use Illuminate\Foundation\Http\FormRequest;

class StoreAddressRequest extends FormRequest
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
            'label' => ['required', 'string', 'max:64'],
            'address_text' => ['required', 'string', 'max:500'],
            'latitude' => ['required', 'numeric', 'between:-90,90'],
            'longitude' => ['required', 'numeric', 'between:-180,180'],
            'place_id' => ['nullable', 'string', 'max:255'],
            'instructions' => ['nullable', 'string', 'max:500'],
            'home_preferences' => ['sometimes', 'nullable', 'array'],
            'home_preferences.allow_charging' => ['sometimes', 'boolean'],
            'home_preferences.allow_water' => ['sometimes', 'boolean'],
            'home_preferences.allow_washroom' => ['sometimes', 'boolean'],
            'home_preferences.max_travel_distance_km' => ['sometimes', 'numeric', 'min:0', 'max:500'],
            'is_default' => ['sometimes', 'boolean'],
        ];
    }
}
