<?php

declare(strict_types=1);

namespace App\Domain\Content\Actions;

use App\Domain\Catalog\Models\Addon;
use App\Domain\Catalog\Models\Service;
use App\Domain\Catalog\Models\ServicePackage;
use App\Settings\PricingSettings;

class GetWebsitePricingAction
{
    /**
     * @return array<string, mixed>
     */
    public function execute(): array
    {
        $hourlyRate = (float) (app(PricingSettings::class)->base_hourly_rate ?: 199);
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

        return [
            'services' => $services,
            'addons' => $addons,
            'hourlyRate' => $hourlyRate,
        ];
    }
}
