<?php

namespace App\Http\Controllers\Website;

use App\Domain\Catalog\Models\Addon;
use App\Domain\Catalog\Models\Service;
use App\Domain\Catalog\Models\ServicePackage;
use App\Domain\Content\Models\CmsPage;
use App\Domain\Content\Models\Faq;
use App\Domain\Zone\Models\ServiceZone;
use App\Http\Controllers\Controller;
use App\Settings\GeneralSettings;
use Inertia\Inertia;
use Inertia\Response;

class WebsiteController extends Controller
{
    public function home(): Response
    {
        $faqs = Faq::query()
            ->where('is_published', true)
            ->orderBy('sort_order')
            ->limit(4)
            ->get(['id', 'category', 'question', 'answer']);

        $services = Service::query()
            ->where('active', true)
            ->whereHas('category', fn ($q) => $q->where('active', true))
            ->with('media')
            ->orderBy('sort_order')
            ->limit(3)
            ->get()
            ->map(fn (Service $service): array => [
                'id' => $service->id,
                'name' => $service->name,
                'slug' => $service->slug,
                'description' => $service->description,
                'included_items' => $service->included_items ?? [],
                'excluded_items' => $service->excluded_items ?? [],
                'default_duration_minutes' => $service->default_duration_minutes,
                'image_url' => ($service->getFirstMediaUrl('image', 'card') ?: $service->getFirstMediaUrl('image'))
                    ?: (file_exists(public_path("images/{$service->slug}.jpg")) ? "/images/{$service->slug}.jpg" : null),
            ]);

        return Inertia::render('website/home', [
            'faqs' => $faqs,
            'services' => $services,
        ]);
    }

    public function about(): Response
    {
        return Inertia::render('website/about');
    }

    public function services(): Response
    {
        $services = Service::query()
            ->where('active', true)
            ->whereHas('category', fn ($q) => $q->where('active', true))
            ->with([
                'category:id,name,slug',
                'media',
                'packages' => fn ($q) => $q->where('active', true)->orderBy('sort_order'),
            ])
            ->orderBy('sort_order')
            ->get()
            ->map(fn (Service $service): array => [
                'id' => $service->id,
                'name' => $service->name,
                'slug' => $service->slug,
                'description' => $service->description,
                'included_items' => $service->included_items ?? [],
                'excluded_items' => $service->excluded_items ?? [],
                'category_name' => $service->category?->name,
                'default_duration_minutes' => $service->default_duration_minutes,
                'starting_price' => $service->packages->min('base_price'),
                'currency' => $service->packages->first()->currency ?? 'NPR',
                'image_url' => ($service->getFirstMediaUrl('image', 'card') ?: $service->getFirstMediaUrl('image'))
                    ?: (file_exists(public_path("images/{$service->slug}.jpg")) ? "/images/{$service->slug}.jpg" : null),
            ]);

        return Inertia::render('website/services/index', [
            'services' => $services,
        ]);
    }

    public function serviceDetail(string $slug): Response
    {
        $service = Service::query()
            ->where('slug', $slug)
            ->where('active', true)
            ->whereHas('category', fn ($q) => $q->where('active', true))
            ->with([
                'category:id,name,slug',
                'packages' => fn ($q) => $q->where('active', true)->orderBy('sort_order'),
                'packages.addons' => fn ($q) => $q->where('active', true),
            ])
            ->firstOrFail();

        return Inertia::render('website/services/show', [
            'service' => [
                'id' => $service->id,
                'name' => $service->name,
                'slug' => $service->slug,
                'description' => $service->description,
                'included_items' => $service->included_items ?? [],
                'excluded_items' => $service->excluded_items ?? [],
                'category_name' => $service->category?->name,
                'default_duration_minutes' => $service->default_duration_minutes,
                'packages' => $service->packages->map(fn (ServicePackage $pkg): array => [
                    'id' => $pkg->id,
                    'name' => $pkg->name,
                    'description' => $pkg->description,
                    'duration_minutes' => $pkg->duration_minutes,
                    'base_price' => (float) $pkg->base_price,
                    'currency' => $pkg->currency,
                    'addons' => $pkg->addons->map(fn (Addon $addon): array => [
                        'id' => $addon->id,
                        'name' => $addon->name,
                        'price' => (float) $addon->price,
                        'currency' => $addon->currency,
                        'duration_delta_minutes' => $addon->duration_delta_minutes,
                    ])->values()->all(),
                ])->values()->all(),
            ],
        ]);
    }

    public function pricing(): Response
    {
        $services = Service::query()
            ->where('active', true)
            ->with(['packages' => fn ($q) => $q->where('active', true)->orderBy('sort_order')])
            ->orderBy('sort_order')
            ->get()
            ->map(fn (Service $service): array => [
                'id' => $service->id,
                'name' => $service->name,
                'slug' => $service->slug,
                'packages' => $service->packages->map(fn (ServicePackage $pkg): array => [
                    'id' => $pkg->id,
                    'name' => $pkg->name,
                    'duration_minutes' => $pkg->duration_minutes,
                    'base_price' => (float) $pkg->base_price,
                    'currency' => $pkg->currency,
                ])->values()->all(),
            ]);

        $addons = Addon::query()
            ->where('active', true)
            ->orderBy('name')
            ->get(['id', 'name', 'description', 'price', 'currency', 'duration_delta_minutes']);

        return Inertia::render('website/pricing', [
            'services' => $services,
            'addons' => $addons,
        ]);
    }

    public function areas(): Response
    {
        $zones = ServiceZone::query()
            ->where('active', true)
            ->orderBy('name')
            ->get([
                'id',
                'name',
                'code',
                'center_latitude',
                'center_longitude',
                'dispatch_radius_km',
                'geometry',
                'timezone',
            ]);

        return Inertia::render('website/areas', [
            'zones' => $zones,
        ]);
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
