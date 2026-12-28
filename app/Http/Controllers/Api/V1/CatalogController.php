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
        $search = trim((string) $request->query('q', ''));
        $perPage = min(50, max(1, $request->integer('per_page', 20)));
        $sort = (string) $request->query('sort', 'popular');

        $services = Service::query()
            ->where('active', true)
            ->when($categoryId > 0, fn ($q) => $q->where('category_id', $categoryId))
            ->when($zoneId > 0, fn ($q) => $q->whereHas('zoneRules', fn ($r) => $r->where('zone_id', $zoneId)->where('active', true)))
            ->when($search !== '', function ($query) use ($search): void {
                $query->where(function ($query) use ($search): void {
                    $query->where('services.name', 'like', "%{$search}%")
                        ->orWhere('services.description', 'like', "%{$search}%")
                        ->orWhereHas('category', fn ($category) => $category
                            ->where('name', 'like', "%{$search}%"));
                });
            })
            ->with([
                'category:id,name,slug',
                'media',
                'packages' => fn ($q) => $q->where('active', true)->orderBy('sort_order'),
                'packages.addons' => fn ($q) => $q->where('active', true),
            ])
            ->when(
                $sort === 'name',
                fn ($query) => $query->orderBy('name'),
                fn ($query) => $query->when(
                    $sort === 'newest',
                    fn ($newest) => $newest->latest('id'),
                    fn ($popular) => $popular->orderBy('sort_order')->latest('id'),
                ),
            )
            ->paginate($perPage);

        $items = collect($services->items())
            ->map(fn (Service $service): array => $this->formatService($service))
            ->values()
            ->all();

        return $this->success($items, [
            'current_page' => $services->currentPage(),
            'last_page' => $services->lastPage(),
            'per_page' => $services->perPage(),
            'total' => $services->total(),
        ]);
    }

    public function show(Service $service): JsonResponse
    {
        if (! $service->active) {
            abort(404);
        }

        $service->load([
            'category:id,name,slug',
            'media',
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
            'image_url' => $service->getFirstMediaUrl('image') ?: null,
            'description' => $service->description,
            'included_items' => $service->included_items ?? [],
            'excluded_items' => $service->excluded_items ?? [],
            'requires_skill' => $service->requires_skill,
            'default_duration_minutes' => $service->default_duration_minutes,
            'min_duration_minutes' => $service->min_duration_minutes,
            'max_duration_minutes' => $service->max_duration_minutes,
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
