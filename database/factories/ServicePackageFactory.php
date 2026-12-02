<?php

namespace Database\Factories;

use App\Domain\Catalog\Models\Service;
use App\Domain\Catalog\Models\ServicePackage;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<ServicePackage>
 */
class ServicePackageFactory extends Factory
{
    protected $model = ServicePackage::class;

    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'service_id' => Service::factory(),
            'name' => fake()->randomElement(['60 Min Quick Clean', '120 Min Standard Clean']),
            'description' => fake()->sentence(),
            'duration_minutes' => 60,
            'base_price' => '500.00',
            'currency' => 'NPR',
            'active' => true,
            'sort_order' => 1,
        ];
    }
}
