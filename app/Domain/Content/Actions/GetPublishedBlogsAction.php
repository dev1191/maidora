<?php

declare(strict_types=1);

namespace App\Domain\Content\Actions;

use App\Domain\Content\Models\Blog;
use Illuminate\Pagination\LengthAwarePaginator;

class GetPublishedBlogsAction
{
    /**
     * @return array{
     *     blogs: LengthAwarePaginator<int, array<string, mixed>>,
     *     categories: list<string>,
     *     filters: array{category: string, search: string}
     * }
     */
    public function execute(string $category = 'all', string $search = '', int $perPage = 15): array
    {
        $category = trim($category);
        $search = trim($search);

        $blogs = Blog::query()
            ->where('status', 'published')
            ->when($category !== '' && $category !== 'all', fn ($q) => $q->where('category', $category))
            ->when($search !== '', function ($q) use ($search): void {
                $q->where(function ($sub) use ($search): void {
                    $sub->where('title', 'like', "%{$search}%")
                        ->orWhere('excerpt', 'like', "%{$search}%")
                        ->orWhere('category', 'like', "%{$search}%");
                });
            })
            ->orderByDesc('published_at')
            ->paginate($perPage)
            ->withQueryString()
            ->through(fn (Blog $blog): array => [
                'id' => $blog->id,
                'title' => $blog->title,
                'slug' => $blog->slug,
                'excerpt' => $blog->excerpt,
                'category' => $blog->category,
                'featured_image' => $blog->featured_image,
                'author_name' => $blog->author?->name ?? 'Maidora Team',
                'published_at' => $blog->published_at?->toDateString(),
            ]);

        $categories = Blog::query()
            ->where('status', 'published')
            ->whereNotNull('category')
            ->where('category', '!=', '')
            ->distinct()
            ->orderBy('category')
            ->pluck('category')
            ->values()
            ->all();

        return [
            'blogs' => $blogs,
            'categories' => $categories,
            'filters' => [
                'category' => $category === '' ? 'all' : $category,
                'search' => $search,
            ],
        ];
    }
}
