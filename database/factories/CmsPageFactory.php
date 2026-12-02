<?php

namespace Database\Factories;

use App\Domain\Content\Models\CmsPage;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<CmsPage>
 */
class CmsPageFactory extends Factory
{
    protected $model = CmsPage::class;

    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $title = fake()->sentence(3);

        return [
            'slug' => fake()->unique()->slug(2),
            'title' => $title,
            'meta_description' => fake()->sentence(),
            'content' => fake()->paragraphs(3, true),
            'is_published' => true,
            'published_at' => now(),
            'updated_by' => null,
        ];
    }
}
