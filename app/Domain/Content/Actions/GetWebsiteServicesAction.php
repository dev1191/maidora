<?php

declare(strict_types=1);

namespace App\Domain\Content\Actions;

use App\Domain\Catalog\Models\Service;

class GetWebsiteServicesAction
{
    /**
     * @return array<string, mixed>
     */
    public function execute(): array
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

        return [
            'services' => $services,
        ];
    }
}
