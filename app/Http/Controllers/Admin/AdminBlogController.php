<?php

namespace App\Http\Controllers\Admin;

use App\Domain\Content\Models\Blog;
use App\Domain\Content\Services\AdminBlogService;
use App\Http\Controllers\Controller;
use App\Queries\BlogListQuery;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class AdminBlogController extends Controller
{
    public function __construct(
        private readonly AdminBlogService $blogService,
    ) {}

    public function index(Request $request, BlogListQuery $query): Response
    {
        Gate::authorize('content.manage');

        return Inertia::render('admin/blogs/index', [
            'blogs' => $query->paginate($request, 15),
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
            'title' => ['required', 'array'],
            'title.en' => ['required', 'string', 'max:255'],
            'title.hi' => ['nullable', 'string', 'max:255'],
            'slug' => ['required', 'string', 'max:255', 'unique:blogs,slug'],
            'excerpt' => ['nullable', 'array'],
            'excerpt.en' => ['nullable', 'string', 'max:500'],
            'excerpt.hi' => ['nullable', 'string', 'max:500'],
            'content' => ['required', 'array'],
            'content.en' => ['required', 'string'],
            'content.hi' => ['nullable', 'string'],
            'featured_image' => ['nullable', 'string'],
            'category' => ['nullable', 'string', 'max:100'],
            'status' => ['required', 'in:draft,published'],
            'published_at' => ['nullable', 'date'],
        ]);

        $blog = $this->blogService->create($validated, $request->user()?->id);

        return back()->with('success', __('messages.blog.created', ['title' => $blog->title]));
    }

    public function edit(Blog $blog): Response
    {
        Gate::authorize('content.manage');

        return Inertia::render('admin/blogs/edit', [
            'blog' => [
                'id' => $blog->id,
                'title' => $blog->title,
                'title_translations' => $blog->getTranslations('title'),
                'slug' => $blog->slug,
                'excerpt' => $blog->excerpt,
                'excerpt_translations' => $blog->getTranslations('excerpt'),
                'content' => $blog->content,
                'content_translations' => $blog->getTranslations('content'),
                'featured_image' => $blog->featured_image,
                'category' => $blog->category,
                'status' => $blog->status,
                'published_at' => format_date($blog->published_at),
            ],
        ]);
    }

    public function show(Blog $blog): Response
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
            'title' => ['required', 'array'],
            'title.en' => ['required', 'string', 'max:255'],
            'title.hi' => ['nullable', 'string', 'max:255'],
            'slug' => ['required', 'string', 'max:255', 'unique:blogs,slug,'.$blog->id],
            'excerpt' => ['nullable', 'array'],
            'excerpt.en' => ['nullable', 'string', 'max:500'],
            'excerpt.hi' => ['nullable', 'string', 'max:500'],
            'content' => ['required', 'array'],
            'content.en' => ['required', 'string'],
            'content.hi' => ['nullable', 'string'],
            'featured_image' => ['nullable', 'string'],
            'category' => ['nullable', 'string', 'max:100'],
            'status' => ['required', 'in:draft,published'],
            'published_at' => ['nullable', 'date'],
        ]);

        $blog = $this->blogService->update($blog, $validated);

        return back()->with('success', __('messages.blog.updated', ['title' => $blog->title]));
    }

    public function destroy(Blog $blog): RedirectResponse
    {
        Gate::authorize('content.manage');

        $this->blogService->delete($blog);

        return back()->with('success', __('messages.blog.deleted', ['title' => $blog->title]));
    }
}
