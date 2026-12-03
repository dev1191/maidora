<?php

namespace App\Http\Controllers\Api\V1;

use App\Domain\Catalog\Models\Addon;
use App\Domain\Catalog\Models\Service;
use App\Domain\Catalog\Models\ServiceCategory;
use App\Domain\Catalog\Models\ServicePackage;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class CatalogController extends ApiController
{
    public function categories(): JsonResponse
    {
        $categories = ServiceCategory::query()
            ->where('active', true)
            ->orderBy('sort_order')
            ->get(['id', 'name', 'slug', 'description', 'sort_order']);

        return $this->success($categories);
    }

    public function services(Request $request): JsonResponse
    {
        $categoryId = $request->integer('category_id');
        $zoneId = $request->integer('zone_id');

        $services = Service::query()
            ->where('active', true)
            ->when($categoryId > 0, fn ($q) => $q->where('category_id', $categoryId))
            ->when($zoneId > 0, fn ($q) => $q->whereHas('zoneRules', fn ($r) => $r->where('zone_id', $zoneId)->where('active', true)))
            ->with([
                'category:id,name,slug',
                'packages' => fn ($q) => $q->where('active', true)->orderBy('sort_order'),
                'packages.addons' => fn ($q) => $q->where('active', true),
            ])
            ->orderBy('sort_order')
            ->get()
            ->map(fn (Service $service): array => $this->formatService($service));

        return $this->success($services);
    }

    public function show(Service $service): JsonResponse
    {
        if (! $service->active) {
            abort(404);
        }

        $service->load([
            'category:id,name,slug',
            'packages' => fn ($q) => $q->where('active', true)->orderBy('sort_order'),
            'packages.addons' => fn ($q) => $q->where('active', true),
        ]);

        return $this->success($this->formatService($service));
    }

    /**
     * @return array<string, mixed>
     */
    private function formatService(Service $service): array
    {
        return [
            'id' => $service->id,
            'name' => $service->name,
            'slug' => $service->slug,
            'description' => $service->description,
            'included_items' => $service->included_items ?? [],
            'excluded_items' => $service->excluded_items ?? [],
            'requires_skill' => $service->requires_skill,
            'default_duration_minutes' => $service->default_duration_minutes,
            'pricing_model' => $service->pricing_model->value,
            'category' => $service->category ? [
                'id' => $service->category->id,
                'name' => $service->category->name,
                'slug' => $service->category->slug,
            ] : null,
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
                    'slug' => $addon->slug,
                    'description' => $addon->description,
                    'price' => (float) $addon->price,
                    'currency' => $addon->currency,
                    'duration_delta_minutes' => $addon->duration_delta_minutes,
                ])->values()->all(),
            ])->values()->all(),
        ];
    }
}
