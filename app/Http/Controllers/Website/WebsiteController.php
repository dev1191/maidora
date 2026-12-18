<?php

namespace App\Http\Controllers\Website;

use App\Domain\Catalog\Models\Service;
use App\Domain\Content\Actions\GetPublishedBlogAction;
use App\Domain\Content\Actions\GetPublishedBlogsAction;
use App\Domain\Content\Actions\GetWebsiteAreasAction;
use App\Domain\Content\Actions\GetWebsiteHomeDataAction;
use App\Domain\Content\Actions\GetWebsitePricingAction;
use App\Domain\Content\Actions\GetWebsiteServiceDetailAction;
use App\Domain\Content\Actions\GetWebsiteServicesAction;
use App\Domain\Content\Models\CmsPage;
use App\Domain\Content\Models\Faq;
use App\Http\Controllers\Controller;
use App\Settings\GeneralSettings;
use Illuminate\Http\Request;
use Illuminate\Http\Response as HttpResponse;
use Inertia\Inertia;
use Inertia\Response;

class WebsiteController extends Controller
{
    public function sitemap(): HttpResponse
    {
        $baseUrl = rtrim((string) config('app.url'), '/');
        $staticRoutes = [
            'home',
            'website.about',
            'website.services',
            'website.pricing',
            'website.areas',
            'website.how-it-works',
            'website.faq',
            'website.contact',
        ];
        $legalRoutes = [
            'cancellation-policy' => 'website.cancellation',
            'privacy-policy' => 'website.privacy',
            'terms' => 'website.terms',
        ];

        $staticUrls = collect($staticRoutes)->map(fn (string $routeName): array => [
            'loc' => $baseUrl.route($routeName, [], false),
            'lastmod' => null,
        ]);
        $legalUrls = CmsPage::query()
            ->where('is_published', true)
            ->whereIn('slug', array_keys($legalRoutes))
            ->orderBy('slug')
            ->get(['slug', 'updated_at'])
            ->map(fn (CmsPage $page): array => [
                'loc' => $baseUrl.route($legalRoutes[$page->slug], [], false),
                'lastmod' => $page->updated_at?->toDateString(),
            ]);
        $serviceUrls = Service::query()
            ->where('active', true)
            ->whereHas('category', fn ($query) => $query->where('active', true))
            ->orderBy('slug')
            ->get(['slug', 'updated_at'])
            ->map(fn (Service $service): array => [
                'loc' => $baseUrl.route('website.services.show', ['slug' => $service->slug], false),
                'lastmod' => $service->updated_at?->toDateString(),
            ]);

        return response()->view('sitemap', [
            'urls' => $staticUrls->concat($legalUrls)->concat($serviceUrls),
        ], 200, ['Content-Type' => 'application/xml; charset=UTF-8']);
    }

    public function robots(): HttpResponse
    {
        $sitemapUrl = rtrim((string) config('app.url'), '/').route('website.sitemap', [], false);

        return response(
            "User-agent: *\nDisallow:\n\nSitemap: {$sitemapUrl}\n",
            200,
            ['Content-Type' => 'text/plain; charset=UTF-8'],
        );
    }

    public function home(GetWebsiteHomeDataAction $action): Response
    {
        return Inertia::render('website/home', $action->execute());
    }

    public function about(): Response
    {
        return Inertia::render('website/about');
    }

    public function services(GetWebsiteServicesAction $action): Response
    {
        return Inertia::render('website/services/index', $action->execute());
    }

    public function serviceDetail(string $slug, GetWebsiteServiceDetailAction $action): Response
    {
        return Inertia::render('website/services/show', [
            'service' => $action->execute($slug),
        ]);
    }

    public function pricing(GetWebsitePricingAction $action): Response
    {
        return Inertia::render('website/pricing', $action->execute());
    }

    public function areas(GetWebsiteAreasAction $action): Response
    {
        return Inertia::render('website/areas', $action->execute());
    }

    public function howItWorks(): Response
    {
        return Inertia::render('website/how-it-works');
    }

    public function faq(): Response
    {
        $faqs = Faq::query()
            ->where('is_published', true)
            ->orderBy('sort_order')
            ->get(['id', 'category', 'question', 'answer']);

        return Inertia::render('website/faq', [
            'faqs' => $faqs,
        ]);
    }

    public function contact(GeneralSettings $settings): Response
    {
        return Inertia::render('website/contact', [
            'supportEmail' => $settings->support_email,
            'supportPhone' => $settings->support_phone,
        ]);
    }

    public function blogIndex(Request $request, GetPublishedBlogsAction $action): Response
    {
        return Inertia::render('website/blog/index', $action->execute(
            category: (string) $request->query('category', 'all'),
            search: (string) $request->query('search', ''),
        ));
    }

    public function blogShow(string $slug, GetPublishedBlogAction $action): Response
    {
        return Inertia::render('website/blog/show', [
            'blog' => $action->execute($slug),
        ]);
    }

    public function legal(string $slug): Response
    {
        $page = CmsPage::query()
            ->where('slug', $slug)
            ->where('is_published', true)
            ->firstOrFail();

        return Inertia::render('website/legal/show', [
            'page' => [
                'slug' => $page->slug,
                'title' => $page->title,
                'meta_description' => $page->meta_description,
                'content' => $page->content,
                'updated_at' => $page->updated_at?->toDateString(),
            ],
        ]);
    }
}
