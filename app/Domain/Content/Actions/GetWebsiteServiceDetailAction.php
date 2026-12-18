<?php

declare(strict_types=1);

namespace App\Domain\Content\Actions;

use App\Domain\Catalog\Models\Addon;
use App\Domain\Catalog\Models\Service;
use App\Domain\Catalog\Models\ServicePackage;

class GetWebsiteServiceDetailAction
{
    /**
     * @return array<string, mixed>
     */
    public function execute(string $slug): array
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

        return [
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
        ];
    }
}
