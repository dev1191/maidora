<?php

declare(strict_types=1);

namespace App\Domain\Content\Actions;

use App\Domain\Content\Models\Blog;

class GetPublishedBlogAction
{
    /**
     * @return array<string, mixed>
     */
    public function execute(string $slug): array
    {
        $blog = Blog::query()
            ->where('status', 'published')
            ->where('slug', $slug)
            ->firstOrFail();

        return [
            'id' => $blog->id,
            'title' => $blog->title,
            'slug' => $blog->slug,
            'excerpt' => $blog->excerpt,
            'content' => $blog->content,
            'featured_image' => $blog->featured_image,
            'category' => $blog->category,
            'author_name' => $blog->author?->name ?? 'Maidora Team',
            'published_at' => $blog->published_at?->toDateString(),
            'created_at' => $blog->created_at?->toDateString(),
        ];
    }
}
