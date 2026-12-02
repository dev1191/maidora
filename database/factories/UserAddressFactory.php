<?php

namespace Database\Factories;

use App\Domain\Customer\Models\UserAddress;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<UserAddress>
 */
class UserAddressFactory extends Factory
{
    protected $model = UserAddress::class;

    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'user_id' => User::factory()->phoneOnly(),
            'label' => fake()->randomElement(['Home', 'Office', 'Apartment']),
            'address_text' => fake()->streetAddress().', Kathmandu',
            'latitude' => fake()->latitude(27.65, 27.75),
            'longitude' => fake()->longitude(85.28, 85.38),
            'place_id' => null,
            'zone_id' => null,
            'instructions' => fake()->optional()->sentence(),
            'is_default' => false,
        ];
    }
}
