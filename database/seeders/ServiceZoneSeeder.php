<?php

namespace Database\Seeders;

use App\Domain\Zone\Models\ServiceZone;
use App\Domain\Zone\Models\ZoneOperatingHour;
use Illuminate\Database\Seeder;

class ServiceZoneSeeder extends Seeder
{
    public function run(): void
    {
        $zones = [
            [
                'code' => 'KTM-CENTRAL',
                'name' => 'Kathmandu Central',
                'active' => true,
                'center_latitude' => 27.7172000,
                'center_longitude' => 85.3240000,
                'dispatch_radius_km' => 8.00,
                'timezone' => 'Asia/Kathmandu',
            ],
            [
                'code' => 'DEL-CENTRAL',
                'name' => 'New Delhi',
                'active' => true,
                'center_latitude' => 28.6139000,
                'center_longitude' => 77.2090000,
                'dispatch_radius_km' => 10.00,
                'timezone' => 'Asia/Kolkata',
            ],
            [
                'code' => 'GZB-CENTRAL',
                'name' => 'Ghaziabad',
                'active' => true,
                'center_latitude' => 28.6692000,
                'center_longitude' => 77.4538000,
                'dispatch_radius_km' => 8.00,
                'timezone' => 'Asia/Kolkata',
            ],
        ];

        foreach ($zones as $zoneData) {
            $zone = ServiceZone::query()->updateOrCreate(
                ['code' => $zoneData['code']],
                [
                    'name' => $zoneData['name'],
                    'active' => $zoneData['active'],
                    'center_latitude' => $zoneData['center_latitude'],
                    'center_longitude' => $zoneData['center_longitude'],
                    'dispatch_radius_km' => $zoneData['dispatch_radius_km'],
                    'timezone' => $zoneData['timezone'],
                ],
            );

            foreach (range(1, 7) as $weekday) {
                ZoneOperatingHour::query()->updateOrCreate(
                    ['zone_id' => $zone->id, 'weekday' => $weekday],
                    [
                        'opens_at' => '07:00:00',
                        'closes_at' => '20:00:00',
                        'is_closed' => false,
                    ],
                );
            }
        }
    }
}
