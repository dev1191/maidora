<?php

namespace Database\Factories;

use App\Domain\Catalog\Models\Service;
use App\Domain\Catalog\Models\ServiceCategory;
use App\Enums\PricingModel;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Service>
 */
class ServiceFactory extends Factory
{
    protected $model = Service::class;

    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'category_id' => ServiceCategory::factory(),
            'name' => fake()->words(3, true),
            'slug' => fake()->unique()->slug(3),
            'description' => fake()->paragraph(),
            'active' => true,
            'requires_skill' => false,
            'default_duration_minutes' => 60,
            'pricing_model' => PricingModel::Package,
            'min_duration_minutes' => 60,
            'max_duration_minutes' => 240,
            'sort_order' => 1,
        ];
    }
}
