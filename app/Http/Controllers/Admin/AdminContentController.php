<?php

namespace App\Http\Controllers\Admin;

use App\Domain\Content\Models\CmsPage;
use App\Domain\Content\Models\ContactSubmission;
use App\Domain\Content\Models\Faq;
use App\Enums\ContactSubmissionStatus;
use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class AdminContentController extends Controller
{
    public function index(): Response
    {
        Gate::authorize('content.manage');

        return Inertia::render('admin/content/index', [
            'pages' => CmsPage::query()
                ->orderBy('slug')
                ->get(['id', 'slug', 'title', 'meta_description', 'content', 'is_published', 'updated_at'])
                ->map(fn (CmsPage $page): array => [
                    'id' => $page->id,
                    'slug' => $page->slug,
                    'title' => $page->title,
                    'title_translations' => $page->getTranslations('title'),
                    'meta_description' => $page->meta_description,
                    'content' => $page->content,
                    'content_translations' => $page->getTranslations('content'),
                    'is_published' => $page->is_published,
                    'updated_at' => format_datetime($page->updated_at),
                ]),
            'faqs' => Faq::query()
                ->orderBy('sort_order')
                ->orderBy('id')
                ->get(['id', 'category', 'question', 'answer', 'sort_order', 'is_published'])
                ->map(fn (Faq $faq): array => [
                    'id' => $faq->id,
                    'category' => $faq->category,
                    'question' => $faq->question,
                    'question_translations' => $faq->getTranslations('question'),
                    'answer' => $faq->answer,
                    'answer_translations' => $faq->getTranslations('answer'),
                    'sort_order' => $faq->sort_order,
                    'is_published' => $faq->is_published,
                ]),
            'submissions' => ContactSubmission::query()
                ->latest('id')
                ->limit(25)
                ->get(['id', 'name', 'email', 'phone', 'subject', 'message', 'status', 'created_at']),
        ]);
    }

    public function storeFaq(Request $request): RedirectResponse
    {
        Gate::authorize('content.manage');

        $validated = $this->validateFaq($request);

        Faq::query()->create([
            'category' => $validated['category'] ?? null,
            'question' => $validated['question'],
            'answer' => $validated['answer'],
            'sort_order' => $validated['sort_order'] ?? 0,
            'is_published' => (bool) ($validated['is_published'] ?? true),
        ]);

        return back()->with('success', __('messages.content.faq_added'));
    }

    public function storePage(Request $request): RedirectResponse
    {
        Gate::authorize('content.manage');

        $validated = $request->validate([
            'slug' => ['required', 'string', 'max:255', 'unique:cms_pages,slug'],
            'title' => ['required', 'array'],
            'title.en' => ['required', 'string', 'max:255'],
            'title.hi' => ['nullable', 'string', 'max:255'],
            'meta_description' => ['nullable', 'string', 'max:500'],
            'content' => ['required', 'array'],
            'content.en' => ['required', 'string'],
            'content.hi' => ['nullable', 'string'],
            'is_published' => ['sometimes', 'boolean'],
        ]);

        $page = CmsPage::query()->create([
            'slug' => $validated['slug'],
            'title' => $validated['title'],
            'meta_description' => $validated['meta_description'] ?? null,
            'content' => $validated['content'],
            'is_published' => (bool) ($validated['is_published'] ?? true),
            'published_at' => (bool) ($validated['is_published'] ?? true) ? now() : null,
            'updated_by' => $request->user()?->id,
        ]);

        return back()->with('success', __('messages.content.page_created', ['title' => $page->title]));
    }

    public function updateFaq(Request $request, Faq $faq): RedirectResponse
    {
        Gate::authorize('content.manage');

        $validated = $this->validateFaq($request);

        $faq->update([
            'category' => $validated['category'] ?? null,
            'question' => $validated['question'],
            'answer' => $validated['answer'],
            'sort_order' => $validated['sort_order'] ?? 0,
            'is_published' => (bool) ($validated['is_published'] ?? $faq->is_published),
        ]);

        return back()->with('success', __('messages.content.faq_updated'));
    }

    /**
     * @return array<string, mixed>
     */
    private function validateFaq(Request $request): array
    {
        return $request->validate([
            'category' => ['nullable', 'string', 'max:64'],
            'question' => ['required', 'array'],
            'question.en' => ['required', 'string', 'max:255'],
            'question.hi' => ['nullable', 'string', 'max:255'],
            'answer' => ['required', 'array'],
            'answer.en' => ['required', 'string', 'max:2000'],
            'answer.hi' => ['nullable', 'string', 'max:2000'],
            'sort_order' => ['nullable', 'integer', 'min:0', 'max:1000'],
            'is_published' => ['sometimes', 'boolean'],
        ]);
    }

    public function destroyFaq(Faq $faq): RedirectResponse
    {
        Gate::authorize('content.manage');

        $faq->delete();

        return back()->with('success', __('messages.content.faq_deleted'));
    }

    public function updatePage(Request $request, CmsPage $page): RedirectResponse
    {
        Gate::authorize('content.manage');

        $validated = $request->validate([
            'title' => ['required', 'array'],
            'title.en' => ['required', 'string', 'max:255'],
            'title.hi' => ['nullable', 'string', 'max:255'],
            'meta_description' => ['nullable', 'string', 'max:500'],
            'content' => ['required', 'array'],
            'content.en' => ['required', 'string'],
            'content.hi' => ['nullable', 'string'],
            'is_published' => ['required', 'boolean'],
        ]);

        $page->update([
            'title' => $validated['title'],
            'meta_description' => $validated['meta_description'] ?? null,
            'content' => $validated['content'],
            'is_published' => (bool) $validated['is_published'],
            'published_at' => $validated['is_published'] ? ($page->published_at ?? now()) : null,
            'updated_by' => $request->user()?->id,
        ]);

        return back()->with('success', __('messages.content.page_updated', ['title' => $page->title]));
    }

    public function updateSubmissionStatus(Request $request, ContactSubmission $submission): RedirectResponse
    {
        Gate::authorize('content.manage');

        $validated = $request->validate([
            'status' => ['required', Rule::enum(ContactSubmissionStatus::class)],
        ]);

        $submission->update([
            'status' => ContactSubmissionStatus::from((string) $validated['status']),
        ]);

        return back()->with('success', __('messages.content.submission_status_updated'));
    }
}
