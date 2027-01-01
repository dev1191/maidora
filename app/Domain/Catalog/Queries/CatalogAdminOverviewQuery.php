<?php

namespace App\Domain\Catalog\Queries;

use App\Domain\Catalog\Models\Addon;
use App\Domain\Catalog\Models\Service;
use App\Domain\Catalog\Models\ServiceCategory;
use App\Domain\Catalog\Models\ServicePackage;

class CatalogAdminOverviewQuery
{
    /**
     * Fetch formatted catalog data for the admin catalog management screen.
     *
     * @return array{
     *     categories: array<int, array<string, mixed>>,
     *     services: array<int, array<string, mixed>>,
     *     packages: array<int, array<string, mixed>>,
     *     addons: array<int, array<string, mixed>>
     * }
     */
    public function execute(): array
    {
        return [
            'categories' => ServiceCategory::query()
                ->with('media')
                ->withCount('services')
                ->orderBy('sort_order')
                ->get()
                ->map(fn (ServiceCategory $category): array => [
                    'id' => $category->id,
                    'name' => $category->name,
                    'name_translations' => $category->getTranslations('name'),
                    'slug' => $category->slug,
                    'description' => $category->description,
                    'description_translations' => $category->getTranslations('description'),
                    'active' => $category->active,
                    'services_count' => $category->services_count,
                    'image_url' => $category->getFirstMediaUrl('image', 'thumb') ?: ($category->getFirstMediaUrl('image') ?: null),
                ])
                ->all(),
            'services' => Service::query()
                ->with(['category:id,name', 'media'])
                ->withCount('packages')
                ->orderBy('sort_order')
                ->get()
                ->map(fn (Service $service): array => [
                    'id' => $service->id,
                    'category_id' => $service->category_id,
                    'category_name' => $service->category?->name,
                    'name' => $service->name,
                    'name_translations' => $service->getTranslations('name'),
                    'slug' => $service->slug,
                    'description' => $service->description,
                    'description_translations' => $service->getTranslations('description'),
                    'included_items' => $service->included_items ?? [],
                    'excluded_items' => $service->excluded_items ?? [],
                    'active' => $service->active,
                    'requires_skill' => $service->requires_skill,
                    'default_duration_minutes' => $service->default_duration_minutes,
                    'min_duration_minutes' => $service->min_duration_minutes,
                    'max_duration_minutes' => $service->max_duration_minutes,
                    'pricing_model' => $service->pricing_model->value,
                    'packages_count' => $service->packages_count,
                    'image_url' => $service->getFirstMediaUrl('image', 'thumb') ?: ($service->getFirstMediaUrl('image') ?: null),
                ])
                ->all(),
            'packages' => ServicePackage::query()
                ->with(['service:id,name', 'addons:id,name'])
                ->orderBy('service_id')
                ->orderBy('sort_order')
                ->get()
                ->map(fn (ServicePackage $pkg): array => [
                    'id' => $pkg->id,
                    'service_id' => $pkg->service_id,
                    'service_name' => $pkg->service?->name,
                    'name' => $pkg->name,
                    'name_translations' => $pkg->getTranslations('name'),
                    'duration_minutes' => $pkg->duration_minutes,
                    'base_price' => (float) $pkg->base_price,
                    'currency' => $pkg->currency,
                    'active' => $pkg->active,
                    'addon_ids' => $pkg->addons->pluck('id')->values()->all(),
                ])
                ->all(),
            'addons' => Addon::query()
                ->with('media')
                ->orderBy('name')
                ->get()
                ->map(fn (Addon $addon): array => [
                    'id' => $addon->id,
                    'name' => $addon->name,
                    'name_translations' => $addon->getTranslations('name'),
                    'slug' => $addon->slug,
                    'description' => $addon->description,
                    'description_translations' => $addon->getTranslations('description'),
                    'price' => $addon->price,
                    'currency' => $addon->currency,
                    'duration_delta_minutes' => $addon->duration_delta_minutes,
                    'active' => $addon->active,
                    'image_url' => $addon->getFirstMediaUrl('image', 'thumb') ?: ($addon->getFirstMediaUrl('image') ?: null),
                ])
                ->all(),
        ];
    }
}
