<?php

namespace Database\Factories;

use App\Domain\Zone\Models\ZoneWaitlist;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<ZoneWaitlist>
 */
class ZoneWaitlistFactory extends Factory
{
    protected $model = ZoneWaitlist::class;

    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'user_id' => null,
            'phone' => fake()->phoneNumber(),
            'pincode' => fake()->postcode(),
            'latitude' => fake()->latitude(27.65, 27.75),
            'longitude' => fake()->longitude(85.28, 85.38),
        ];
    }
}
