<?php

namespace Database\Factories;

use App\Domain\Customer\Models\CustomerProfile;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<CustomerProfile>
 */
class CustomerProfileFactory extends Factory
{
    protected $model = CustomerProfile::class;

    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'user_id' => User::factory()->phoneOnly(),
            'display_name' => fake()->name(),
            'preferences' => [],
        ];
    }
}
