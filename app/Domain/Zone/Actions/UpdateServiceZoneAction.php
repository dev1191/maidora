<?php

namespace App\Domain\Zone\Actions;

use App\Domain\Zone\Models\ServiceZone;

class UpdateServiceZoneAction
{
    /**
     * Update an existing service zone's configuration and optional geofence geometry.
     *
     * @param  array<string, mixed>  $data
     */
    public function execute(ServiceZone $zone, array $data): ServiceZone
    {
        $zone->update([
            'name' => $data['name'],
            'code' => strtoupper(trim((string) $data['code'])),
            'center_latitude' => $data['center_latitude'],
            'center_longitude' => $data['center_longitude'],
            'dispatch_radius_km' => $data['dispatch_radius_km'],
            'geometry' => array_key_exists('geometry', $data) ? $data['geometry'] : $zone->geometry,
            'timezone' => $data['timezone'],
            'active' => (bool) $data['active'],
        ]);

        return $zone->refresh();
    }
}
