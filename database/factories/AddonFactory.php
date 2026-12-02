<?php

namespace Database\Factories;

use App\Domain\Catalog\Models\Addon;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Addon>
 */
class AddonFactory extends Factory
{
    protected $model = Addon::class;

    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'name' => fake()->words(2, true),
            'slug' => fake()->unique()->slug(2),
            'description' => fake()->sentence(),
            'price' => '150.00',
            'currency' => 'NPR',
            'duration_delta_minutes' => 15,
            'active' => true,
        ];
    }
}
