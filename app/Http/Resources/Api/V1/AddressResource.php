<?php

namespace App\Http\Resources\Api\V1;

use App\Domain\Customer\Models\UserAddress;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @mixin UserAddress
 */
class AddressResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'label' => $this->label,
            'address_text' => $this->address_text,
            'latitude' => (float) $this->latitude,
            'longitude' => (float) $this->longitude,
            'place_id' => $this->place_id,
            'zone_id' => $this->zone_id,
            'instructions' => $this->instructions,
            'home_preferences' => $this->home_preferences,
            'is_default' => $this->is_default,
            'created_at' => $this->created_at?->toIso8601String(),
            'updated_at' => $this->updated_at?->toIso8601String(),
        ];
    }
}
