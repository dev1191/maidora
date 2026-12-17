<?php

namespace App\Http\Controllers\Api\V1;

use App\Domain\Content\Models\CmsPage;
use App\Domain\Content\Models\Faq;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ContentController extends ApiController
{
    /**
     * Get published FAQs grouped by category.
     */
    public function faqs(Request $request): JsonResponse
    {
        $faqs = Faq::query()
            ->where('is_published', true)
            ->orderBy('category', 'asc')
            ->orderBy('sort_order', 'asc')
            ->get()
            ->groupBy('category')
            ->map(function ($faqs, $category) {
                return [
                    'category' => $category,
                    'faqs' => $faqs->map(function ($faq) {
                        return [
                            'id' => $faq->id,
                            'question' => $faq->question,
                            'answer' => $faq->answer,
                        ];
                    }),
                ];
            });

        return $this->success($faqs);
    }

    /**
     * List published CMS pages.
     */
    public function pages(Request $request): JsonResponse
    {
        $pages = CmsPage::query()
            ->where('is_published', true)
            ->orderBy('title', 'asc')
            ->get()
            ->map(function ($page) {
                return [
                    'id' => $page->id,
                    'slug' => $page->slug,
                    'title' => $page->title,
                    'meta_description' => $page->meta_description,
                    'created_at' => $page->created_at->toIso8601String(),
                    'updated_at' => $page->updated_at->toIso8601String(),
                ];
            });

        return $this->success($pages);
    }

    /**
     * Get a single CMS page by slug.
     */
    public function page(Request $request, string $slug): JsonResponse
    {
        $page = CmsPage::query()
            ->where('slug', $slug)
            ->where('is_published', true)
            ->firstOrFail();

        return $this->success([
            'id' => $page->id,
            'slug' => $page->slug,
            'title' => $page->title,
            'meta_description' => $page->meta_description,
            'content' => $page->content,
            'created_at' => $page->created_at->toIso8601String(),
            'updated_at' => $page->updated_at->toIso8601String(),
        ]);
    }
}
