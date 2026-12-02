<?php

namespace App\Domain\Zone\Actions;

use App\Domain\Zone\Models\ServiceZone;
use App\Domain\Zone\Models\ZoneOperatingHour;
use Illuminate\Support\Facades\DB;

class CreateServiceZoneAction
{
    /**
     * Create a new service zone along with default 7-day operating hours.
     *
     * @param  array<string, mixed>  $data
     */
    public function execute(array $data): ServiceZone
    {
        return DB::transaction(function () use ($data): ServiceZone {
            $zone = ServiceZone::query()->create([
                'name' => $data['name'],
                'code' => strtoupper(trim((string) $data['code'])),
                'active' => (bool) ($data['active'] ?? true),
                'center_latitude' => $data['center_latitude'],
                'center_longitude' => $data['center_longitude'],
                'dispatch_radius_km' => $data['dispatch_radius_km'],
                'geometry' => $data['geometry'] ?? null,
                'timezone' => $data['timezone'],
            ]);

            foreach (range(1, 7) as $weekday) {
                ZoneOperatingHour::query()->create([
                    'zone_id' => $zone->id,
                    'weekday' => $weekday,
                    'opens_at' => '07:00:00',
                    'closes_at' => '20:00:00',
                    'is_closed' => false,
                ]);
            }

            return $zone;
        });
    }
}
