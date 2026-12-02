<?php

namespace App\Domain\Customer\Actions;

use App\Domain\Customer\Models\UserAddress;
use App\Domain\Zone\Actions\ResolveServiceZoneAction;
use Illuminate\Support\Facades\DB;

class UpdateAddressAction
{
    public function __construct(
        private readonly ResolveServiceZoneAction $resolveServiceZone,
    ) {}

    /**
     * @param  array<string, mixed>  $attributes
     */
    public function execute(UserAddress $address, array $attributes): UserAddress
    {
        $latitude = (float) ($attributes['latitude'] ?? $address->latitude);
        $longitude = (float) ($attributes['longitude'] ?? $address->longitude);

        if (array_key_exists('latitude', $attributes) || array_key_exists('longitude', $attributes)) {
            $zoneResult = $this->resolveServiceZone->execute($latitude, $longitude);
            $attributes['zone_id'] = $zoneResult['zone']?->id;
        }

        return DB::transaction(function () use ($address, $attributes): UserAddress {
            if ((bool) ($attributes['is_default'] ?? false) === true) {
                UserAddress::query()
                    ->where('user_id', $address->user_id)
                    ->where('id', '!=', $address->id)
                    ->update(['is_default' => false]);
            }

            $address->fill($attributes);
            $address->save();

            return $address->refresh();
        });
    }
}
