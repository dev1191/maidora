<?php

namespace Database\Seeders;

use App\Domain\Catalog\Models\Service;
use App\Domain\Catalog\Models\ServiceCategory;
use App\Enums\PricingModel;
use Illuminate\Database\Seeder;

class CatalogSeeder extends Seeder
{
    public function run(): void
    {
        $category = ServiceCategory::query()->updateOrCreate(
            ['slug' => 'home-help'],
            [
                'name' => 'Home Help',
                'description' => 'Hourly on-demand home-help service.',
                'active' => true,
                'sort_order' => 1,
            ],
        );

        Service::query()->updateOrCreate(
            ['slug' => 'hourly-home-help'],
            [
                'category_id' => $category->id,
                'name' => 'Hourly Home Help',
                'description' => 'Book a background-checked Expert by the hour for cleaning, dishwashing, laundry, and kitchen prep.',
                'included_items' => [
                    'Sweeping & mopping',
                    'Dishwashing & utensil cleanup',
                    'Laundry folding & basic prep',
                ],
                'pricing_model' => PricingModel::Duration,
                'default_duration_minutes' => 60,
                'active' => true,
                'sort_order' => 1,
            ],
        );
    }
}
