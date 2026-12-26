<?php

declare(strict_types=1);

namespace App\Domain\Content\Services;

use App\Domain\Content\Models\Blog;

class AdminBlogService
{
    /**
     * @param  array<string, mixed>  $validated
     */
    public function create(array $validated, ?int $authorId): Blog
    {
        return Blog::query()->create([
            'title' => $validated['title'],
            'slug' => $validated['slug'],
            'excerpt' => $validated['excerpt'] ?? null,
            'content' => $this->sanitizeHtml((string) $validated['content']),
            'featured_image' => $validated['featured_image'] ?? null,
            'category' => $validated['category'] ?? null,
            'status' => $validated['status'],
            'author_id' => $authorId,
            'published_at' => $validated['published_at'] ?? null,
        ]);
    }

    /**
     * @param  array<string, mixed>  $validated
     */
    public function update(Blog $blog, array $validated): Blog
    {
        $blog->update([
            'title' => $validated['title'],
            'slug' => $validated['slug'],
            'excerpt' => $validated['excerpt'] ?? null,
            'content' => $this->sanitizeHtml((string) $validated['content']),
            'featured_image' => $validated['featured_image'] ?? null,
            'category' => $validated['category'] ?? null,
            'status' => $validated['status'],
            'published_at' => $validated['published_at'] ?? null,
        ]);

        return $blog->refresh();
    }

    public function delete(Blog $blog): void
    {
        $blog->delete();
    }

    private function sanitizeHtml(string $html): string
    {
        $sanitized = preg_replace(
            '#<(script|style|iframe|object|embed|svg|math|form|input|button|textarea|select)\b[^>]*>.*?</\1>#is',
            '',
            $html,
        ) ?? $html;

        $sanitized = preg_replace(
            '#<(script|style|iframe|object|embed|svg|math|form|input|button|textarea|select)\b[^>]*/?>#is',
            '',
            $sanitized,
        ) ?? $sanitized;

        $sanitized = preg_replace('/\s+on[a-z]+\s*=\s*(?:"[^"]*"|\'[^\']*\'|[^\s>]+)/i', '', $sanitized) ?? $sanitized;

        return preg_replace(
            '/\b(href|src|action|formaction)\s*=\s*(["\']?)\s*(?:javascript|vbscript|data):[^"\'>\s]*\2/i',
            '$1="#"',
            $sanitized,
        ) ?? $sanitized;
    }
}
