<?php

namespace App\Http\Requests\Admin\Catalog;

use App\Enums\PricingModel;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class SaveServiceRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->can('catalog.manage') ?? false;
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'category_id' => ['required', 'integer', 'exists:service_categories,id'],
            'name' => ['required', 'array'],
            'name.en' => ['required', 'string', 'max:150'],
            'name.hi' => ['nullable', 'string', 'max:150'],
            'description' => ['nullable', 'array'],
            'description.en' => ['nullable', 'string', 'max:1000'],
            'description.hi' => ['nullable', 'string', 'max:1000'],
            'included_items' => ['nullable', 'array'],
            'included_items.*' => ['string', 'max:255'],
            'excluded_items' => ['nullable', 'array'],
            'excluded_items.*' => ['string', 'max:255'],
            'default_duration_minutes' => ['required', 'integer', 'min:15', 'max:720'],
            'pricing_model' => ['required', Rule::enum(PricingModel::class)],
            'requires_skill' => ['sometimes', 'boolean'],
            'image' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
        ];
    }
}
