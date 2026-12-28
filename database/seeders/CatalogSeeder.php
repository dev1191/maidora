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
                'min_duration_minutes' => 30,
                'max_duration_minutes' => 480,
                'active' => true,
                'sort_order' => 1,
            ],
        );

        $additionalServices = [
            [
                'slug' => 'deep-clean',
                'name' => 'Deep clean',
                'description' => 'Thorough top-to-bottom deep cleaning of the entire home.',
                'included_items' => [
                    'All rooms dusted and wiped',
                    'Kitchen and bathroom degreased',
                    'Floors scrubbed and mopped',
                ],
                'sort_order' => 2,
            ],
            [
                'slug' => 'kitchen',
                'name' => 'Kitchen',
                'description' => 'Focused kitchen cleaning and organisation.',
                'included_items' => [
                    'Countertops and backsplash cleaned',
                    'Sink and stove degreased',
                    'Appliance exteriors wiped',
                ],
                'sort_order' => 3,
            ],
            [
                'slug' => 'bathroom',
                'name' => 'Bathroom',
                'description' => 'Deep bathroom cleaning and sanitisation.',
                'included_items' => [
                    'Tiles and grout scrubbed',
                    'Fixtures descaled and polished',
                    'Mirror and fittings shined',
                ],
                'sort_order' => 4,
            ],
            [
                'slug' => 'sofa',
                'name' => 'Sofa',
                'description' => 'Sofa and upholstery deep cleaning.',
                'included_items' => [
                    'Vacuuming of cushions and crevices',
                    'Fabric shampoo treatment',
                    'Stain spot treatment',
                ],
                'sort_order' => 5,
            ],
            [
                'slug' => 'move-in',
                'name' => 'Move-in',
                'description' => 'Move-in cleaning to make a new home ready to live in.',
                'included_items' => [
                    'Empty-home deep clean',
                    'Cabinets and shelves wiped',
                    'Windows and tracks cleaned',
                ],
                'sort_order' => 6,
            ],
            [
                'slug' => 'post-reno',
                'name' => 'Post-reno',
                'description' => 'Cleanup after renovation or construction work.',
                'included_items' => [
                    'Dust and debris removal',
                    'Paint and adhesive residue cleaned',
                    'Final wipe-down of all surfaces',
                ],
                'sort_order' => 7,
            ],
        ];

        foreach ($additionalServices as $additionalService) {
            Service::query()->updateOrCreate(
                ['slug' => $additionalService['slug']],
                [
                    'category_id' => $category->id,
                    'name' => $additionalService['name'],
                    'description' => $additionalService['description'],
                    'included_items' => $additionalService['included_items'],
                    'pricing_model' => PricingModel::Duration,
                    'default_duration_minutes' => 60,
                    'min_duration_minutes' => 30,
                    'max_duration_minutes' => 480,
                    'active' => true,
                    'sort_order' => $additionalService['sort_order'],
                ],
            );
        }
    }
}
