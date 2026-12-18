<?php

namespace Database\Factories;

use App\Domain\Content\Models\Blog;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Blog>
 */
class BlogFactory extends Factory
{
    protected $model = Blog::class;

    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'title' => fake()->sentence(3),
            'slug' => fake()->unique()->slug(2),
            'excerpt' => fake()->sentence(),
            'content' => fake()->paragraphs(3, true),
            'featured_image' => null,
            'category' => fake()->randomElement(['Home Care Tips', 'News', 'Guides']),
            'status' => 'published',
            'author_id' => User::factory(),
            'published_at' => now(),
        ];
    }
}
