<?php

declare(strict_types=1);

namespace App\Domain\Content\Actions;

use App\Domain\Catalog\Models\Service;
use App\Domain\Content\Models\Faq;
use App\Settings\GeneralSettings;
use App\Settings\PricingSettings;

class GetWebsiteHomeDataAction
{
    /**
     * @return array<string, mixed>
     */
    public function execute(): array
    {
        $faqs = Faq::query()
            ->where('is_published', true)
            ->orderBy('sort_order')
            ->limit(8)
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

        $currency = strtoupper(app(GeneralSettings::class)->default_currency ?: 'INR');
        $currencySymbol = match ($currency) {
            'INR' => '₹',
            'NPR' => 'Rs ',
            'USD' => '$',
            'EUR' => '€',
            'GBP' => '£',
            default => $currency.' ',
        };

        $hourlyRate = (float) (app(PricingSettings::class)->base_hourly_rate ?: 199);

        return [
            'faqs' => $faqs,
            'services' => $services,
            'hourlyRate' => $hourlyRate,
            'currencySymbol' => $currencySymbol,
        ];
    }
}
