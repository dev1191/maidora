<?php

namespace Database\Factories;

use App\Domain\Worker\Models\WorkerDocumentType;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<WorkerDocumentType>
 */
class WorkerDocumentTypeFactory extends Factory
{
    protected $model = WorkerDocumentType::class;

    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'name' => fake()->words(2, true),
            'slug' => fake()->unique()->slug(2),
            'description' => fake()->sentence(),
            'is_required' => true,
            'requires_expiry' => false,
            'is_active' => true,
            'sort_order' => 1,
        ];
    }
}
