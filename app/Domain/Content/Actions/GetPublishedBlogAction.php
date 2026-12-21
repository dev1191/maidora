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
            'content' => $this->sanitizeHtml((string) $blog->content),
            'featured_image' => $blog->featured_image,
            'category' => $blog->category,
            'author_name' => $blog->author->name ?? 'Maidora Team',
            'published_at' => format_date($blog->published_at),
            'created_at' => format_date($blog->created_at),
        ];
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
