<?php

namespace App\Http\Controllers\Admin;

use App\Domain\Content\Models\Blog;
use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class AdminBlogController extends Controller
{
    public function index(): Response
    {
        Gate::authorize('content.manage');

        $blogs = Blog::query()
            ->with('author:id,name,email')
            ->latest('created_at')
            ->paginate(15)
            ->withQueryString()
            ->through(fn (Blog $blog): array => [
                'id' => $blog->id,
                'title' => $blog->title,
                'slug' => $blog->slug,
                'excerpt' => $blog->excerpt,
                'category' => $blog->category,
                'status' => $blog->status,
                'featured_image' => $blog->featured_image,
                'author_name' => $blog->author->name ?? 'Unknown',
                'published_at' => format_date($blog->published_at),
                'created_at' => format_date($blog->created_at),
            ]);

        return Inertia::render('admin/blogs/index', [
            'blogs' => $blogs,
        ]);
    }

    public function create(): Response
    {
        Gate::authorize('content.manage');

        return Inertia::render('admin/blogs/create');
    }

    public function store(Request $request): RedirectResponse
    {
        Gate::authorize('content.manage');

        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'slug' => ['required', 'string', 'max:255', 'unique:blogs,slug'],
            'excerpt' => ['nullable', 'string', 'max:500'],
            'content' => ['required', 'string'],
            'featured_image' => ['nullable', 'string'],
            'category' => ['nullable', 'string', 'max:100'],
            'status' => ['required', 'in:draft,published'],
            'published_at' => ['nullable', 'date'],
        ]);

        $blog = Blog::query()->create([
            'title' => $validated['title'],
            'slug' => $validated['slug'],
            'excerpt' => $validated['excerpt'],
            'content' => $this->sanitizeHtml($validated['content']),
            'featured_image' => $validated['featured_image'] ?? null,
            'category' => $validated['category'] ?? null,
            'status' => $validated['status'],
            'author_id' => $request->user()?->id,
            'published_at' => $validated['published_at'] ?? null,
        ]);

        return back()->with('success', "Blog post [{$blog->title}] created.");
    }

    public function edit(Blog $blog): Response
    {
        Gate::authorize('content.manage');

        return Inertia::render('admin/blogs/edit', [
            'blog' => [
                'id' => $blog->id,
                'title' => $blog->title,
                'slug' => $blog->slug,
                'excerpt' => $blog->excerpt,
                'content' => $blog->content,
                'featured_image' => $blog->featured_image,
                'category' => $blog->category,
                'status' => $blog->status,
                'published_at' => format_date($blog->published_at),
            ],
        ]);
    }

    public function show(Request $request, Blog $blog): Response
    {
        Gate::authorize('content.manage');

        return Inertia::render('admin/blogs/show', [
            'blog' => $blog->load('author:id,name,email'),
        ]);
    }

    public function update(Request $request, Blog $blog): RedirectResponse
    {
        Gate::authorize('content.manage');

        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'slug' => ['required', 'string', 'max:255', 'unique:blogs,slug,'.$blog->id],
            'excerpt' => ['nullable', 'string', 'max:500'],
            'content' => ['required', 'string'],
            'featured_image' => ['nullable', 'string'],
            'category' => ['nullable', 'string', 'max:100'],
            'status' => ['required', 'in:draft,published'],
            'published_at' => ['nullable', 'date'],
        ]);

        $blog->update([
            'title' => $validated['title'],
            'slug' => $validated['slug'],
            'excerpt' => $validated['excerpt'],
            'content' => $this->sanitizeHtml($validated['content']),
            'featured_image' => $validated['featured_image'] ?? null,
            'category' => $validated['category'] ?? null,
            'status' => $validated['status'],
            'published_at' => $validated['published_at'] ?? null,
        ]);

        return back()->with('success', "Blog post [{$blog->title}] updated.");
    }

    public function destroy(Blog $blog): RedirectResponse
    {
        Gate::authorize('content.manage');

        $blog->delete();

        return back()->with('success', "Blog post [{$blog->title}] deleted.");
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
