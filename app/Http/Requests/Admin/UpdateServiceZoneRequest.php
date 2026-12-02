<?php

namespace App\Http\Requests\Admin;

use App\Domain\Zone\Models\ServiceZone;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateServiceZoneRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->can('zones.manage') ?? false;
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        /** @var ServiceZone|null $zone */
        $zone = $this->route('zone');

        return [
            'name' => ['required', 'string', 'max:120'],
            'code' => ['required', 'string', 'max:32', Rule::unique('service_zones', 'code')->ignore($zone?->id)],
            'center_latitude' => ['required', 'numeric', 'between:-90,90'],
            'center_longitude' => ['required', 'numeric', 'between:-180,180'],
            'dispatch_radius_km' => ['required', 'numeric', 'min:0.5', 'max:100'],
            'geometry' => ['nullable', 'array', 'min:3'],
            'geometry.*' => ['required', 'array', 'size:2'],
            'geometry.*.0' => ['required', 'numeric', 'between:-90,90'],
            'geometry.*.1' => ['required', 'numeric', 'between:-180,180'],
            'timezone' => ['required', 'timezone:all'],
            'active' => ['required', 'boolean'],
        ];
    }
}
