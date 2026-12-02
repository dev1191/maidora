<?php

namespace Database\Factories;

use App\Domain\Zone\Models\ServiceZone;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<ServiceZone>
 */
class ServiceZoneFactory extends Factory
{
    protected $model = ServiceZone::class;

    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'name' => fake()->city().' Core',
            'code' => strtoupper(fake()->unique()->lexify('ZONE-???')),
            'active' => true,
            'geometry' => null,
            'center_latitude' => 27.7172000,
            'center_longitude' => 85.3240000,
            'dispatch_radius_km' => 6.00,
            'timezone' => 'Asia/Kathmandu',
        ];
    }
}
