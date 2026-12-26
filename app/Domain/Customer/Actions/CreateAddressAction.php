<?php

namespace App\Domain\Customer\Actions;

use App\Domain\Customer\Models\UserAddress;
use App\Domain\Zone\Actions\ResolveServiceZoneAction;
use App\Models\User;
use Illuminate\Support\Facades\DB;

class CreateAddressAction
{
    public function __construct(
        private readonly ResolveServiceZoneAction $resolveServiceZone,
    ) {}

    /**
     * @param  array<string, mixed>  $attributes
     */
    public function execute(User $user, array $attributes): UserAddress
    {
        $zoneResult = $this->resolveServiceZone->execute(
            (float) $attributes['latitude'],
            (float) $attributes['longitude'],
        );

        return DB::transaction(function () use ($user, $attributes, $zoneResult): UserAddress {
            $isDefault = (bool) ($attributes['is_default'] ?? false);

            if (! $user->addresses()->exists()) {
                $isDefault = true;
            }

            if ($isDefault) {
                $user->addresses()->update(['is_default' => false]);
            }

            return $user->addresses()->create([
                'label' => $attributes['label'],
                'address_text' => $attributes['address_text'],
                'latitude' => $attributes['latitude'],
                'longitude' => $attributes['longitude'],
                'place_id' => $attributes['place_id'] ?? null,
                'zone_id' => $zoneResult['zone']?->id,
                'instructions' => $attributes['instructions'] ?? null,
                'home_preferences' => $attributes['home_preferences'] ?? null,
                'home_profile' => $attributes['home_profile'] ?? null,
                'is_default' => $isDefault,
            ]);
        });
    }
}
