<?php

namespace Database\Seeders;

use App\Domain\Catalog\Models\Addon;
use App\Domain\Catalog\Models\Service;
use App\Domain\Catalog\Models\ServiceCategory;
use App\Domain\Catalog\Models\ServicePackage;
use App\Domain\Catalog\Models\ZoneServiceRule;
use App\Domain\Zone\Models\ServiceZone;
use App\Enums\PricingModel;
use Illuminate\Database\Seeder;

class CatalogSeeder extends Seeder
{
    public function run(): void
    {
        $homeCategory = ServiceCategory::query()->updateOrCreate(
            ['slug' => 'home-cleaning'],
            [
                'name' => 'Home Cleaning',
                'description' => 'Everyday and deep residential cleaning packages.',
                'active' => true,
                'sort_order' => 1,
            ],
        );

        $kitchenBathCategory = ServiceCategory::query()->updateOrCreate(
            ['slug' => 'kitchen-and-bathroom'],
            [
                'name' => 'Kitchen & Bathroom',
                'description' => 'Targeted hygiene and degreasing care for high-use spaces.',
                'active' => true,
                'sort_order' => 2,
            ],
        );

        $balconyAddon = Addon::query()->updateOrCreate(
            ['slug' => 'balcony-wash'],
            [
                'name' => 'Balcony Wash',
                'description' => 'Sweep and wet-scrub balcony floor and railings.',
                'price' => '150.00',
                'currency' => 'INR',
                'duration_delta_minutes' => 20,
                'active' => true,
            ],
        );

        $fridgeAddon = Addon::query()->updateOrCreate(
            ['slug' => 'fridge-interior'],
            [
                'name' => 'Refrigerator Interior',
                'description' => 'Wipe shelves, trays, and door seals.',
                'price' => '200.00',
                'currency' => 'INR',
                'duration_delta_minutes' => 25,
                'active' => true,
            ],
        );

        $dishesAddon = Addon::query()->updateOrCreate(
            ['slug' => 'dishwashing'],
            [
                'name' => 'Dishwashing',
                'description' => 'Wash and organize one sink load of utensils.',
                'price' => '120.00',
                'currency' => 'INR',
                'duration_delta_minutes' => 15,
                'active' => true,
            ],
        );

        $basicHome = Service::query()->updateOrCreate(
            ['slug' => 'basic-home-cleaning'],
            [
                'category_id' => $homeCategory->id,
                'name' => 'Basic Home Cleaning',
                'description' => 'Floor sweeping, mopping, dusting, surface wiping, and general tidy-up.',
                'included_items' => [
                    'Floor sweeping and wet mopping',
                    'Furniture, shelf, and surface dusting',
                    'Cobweb removal and general tidy-up',
                ],
                'excluded_items' => [
                    'Deep carpet or sofa shampooing',
                    'Exterior window cleaning at height',
                    'Heavy post-renovation debris removal',
                ],
                'active' => true,
                'requires_skill' => false,
                'default_duration_minutes' => 60,
                'pricing_model' => PricingModel::Package,
                'min_duration_minutes' => 60,
                'max_duration_minutes' => 180,
                'sort_order' => 1,
            ],
        );

        $kitchen = Service::query()->updateOrCreate(
            ['slug' => 'kitchen-cleaning'],
            [
                'category_id' => $kitchenBathCategory->id,
                'name' => 'Kitchen Cleaning',
                'description' => 'Countertops, sink sanitization, stovetop exterior, and floor degreasing.',
                'included_items' => [
                    'Countertop and backsplash degreasing',
                    'Sink, tap, and drain sanitization',
                    'Stovetop exterior and exhaust hood wipe-down',
                ],
                'excluded_items' => [
                    'Chimney motor dismantling',
                    'Inside-oven deep carbon scraping',
                ],
                'active' => true,
                'requires_skill' => true,
                'default_duration_minutes' => 60,
                'pricing_model' => PricingModel::Package,
                'min_duration_minutes' => 60,
                'max_duration_minutes' => 120,
                'sort_order' => 2,
            ],
        );

        $bathroom = Service::query()->updateOrCreate(
            ['slug' => 'bathroom-cleaning'],
            [
                'category_id' => $kitchenBathCategory->id,
                'name' => 'Bathroom Cleaning',
                'description' => 'Tiles, sanitary fixtures, mirrors, and floor scrubbing.',
                'included_items' => [
                    'Wall tile and floor scrubbing',
                    'Toilet, basin, and faucet descaling',
                    'Mirror and glass partition wiping',
                ],
                'excluded_items' => [
                    'Plumbing or grout repair',
                    'Hard-water acid etching restoration',
                ],
                'active' => true,
                'requires_skill' => false,
                'default_duration_minutes' => 45,
                'pricing_model' => PricingModel::Package,
                'min_duration_minutes' => 45,
                'max_duration_minutes' => 90,
                'sort_order' => 3,
            ],
        );

        $pkg60 = ServicePackage::query()->updateOrCreate(
            ['service_id' => $basicHome->id, 'name' => '60 Min Express Clean'],
            [
                'description' => 'Ideal for 1-2 room apartments.',
                'duration_minutes' => 60,
                'base_price' => '249.00',
                'currency' => 'INR',
                'active' => true,
                'sort_order' => 1,
            ],
        );
        $pkg60->addons()->sync([$balconyAddon->id, $dishesAddon->id]);

        $pkg120 = ServicePackage::query()->updateOrCreate(
            ['service_id' => $basicHome->id, 'name' => '120 Min Full Home Clean'],
            [
                'description' => 'Thorough clean for 2-3 bedroom homes.',
                'duration_minutes' => 120,
                'base_price' => '399.00',
                'currency' => 'INR',
                'active' => true,
                'sort_order' => 2,
            ],
        );
        $pkg120->addons()->sync([$balconyAddon->id, $fridgeAddon->id, $dishesAddon->id]);

        $pkgKitchen = ServicePackage::query()->updateOrCreate(
            ['service_id' => $kitchen->id, 'name' => '60 Min Kitchen Care'],
            [
                'description' => 'Standard kitchen surfaces, sink, and floor care.',
                'duration_minutes' => 60,
                'base_price' => '299.00',
                'currency' => 'INR',
                'active' => true,
                'sort_order' => 1,
            ],
        );
        $pkgKitchen->addons()->sync([$fridgeAddon->id, $dishesAddon->id]);

        $pkgBath = ServicePackage::query()->updateOrCreate(
            ['service_id' => $bathroom->id, 'name' => '45 Min Bathroom Refresh'],
            [
                'description' => 'Complete bathroom fixture and tile sanitization.',
                'duration_minutes' => 45,
                'base_price' => '199.00',
                'currency' => 'INR',
                'active' => true,
                'sort_order' => 1,
            ],
        );
        $pkgBath->addons()->sync([]);

        $deepCategory = ServiceCategory::query()->updateOrCreate(
            ['slug' => 'deep-cleaning-and-upholstery'],
            [
                'name' => 'Deep Cleaning & Upholstery',
                'description' => 'Intensive seasonal deep cleaning, sofa shampooing, and mattress care.',
                'active' => true,
                'sort_order' => 3,
            ],
        );

        $laundryCategory = ServiceCategory::query()->updateOrCreate(
            ['slug' => 'laundry-and-home-care'],
            [
                'name' => 'Laundry & Home Care',
                'description' => 'Ironing, wardrobe folding, and everyday household help.',
                'active' => true,
                'sort_order' => 4,
            ],
        );

        $deepHome = Service::query()->updateOrCreate(
            ['slug' => 'deep-home-cleaning'],
            [
                'category_id' => $deepCategory->id,
                'name' => 'Deep Home Cleaning',
                'description' => 'Top-to-bottom scrubbing, window tracks, fans, and hard-to-reach corners.',
                'included_items' => [
                    'Ceiling fans, light fixtures, and switchboard wiping',
                    'Window sills, tracks, and interior glass cleaning',
                    'Deep floor scrubbing and bathroom/kitchen descaling',
                ],
                'excluded_items' => [
                    'Exterior high-rise glass cleaning',
                    'Wall painting or structural repairs',
                ],
                'active' => true,
                'requires_skill' => true,
                'default_duration_minutes' => 180,
                'pricing_model' => PricingModel::Package,
                'min_duration_minutes' => 120,
                'max_duration_minutes' => 360,
                'sort_order' => 4,
            ],
        );

        $sofaCleaning = Service::query()->updateOrCreate(
            ['slug' => 'sofa-and-carpet-cleaning'],
            [
                'category_id' => $deepCategory->id,
                'name' => 'Sofa & Carpet Cleaning',
                'description' => 'Dry vacuuming and foam shampooing for fabric sofas and carpets.',
                'included_items' => [
                    'HEPA dry vacuuming of cushions and crevices',
                    'Stain spot-treatment and foam shampooing',
                    'Moisture extraction',
                ],
                'excluded_items' => [
                    'Leather re-dyeing or tear repair',
                ],
                'active' => true,
                'requires_skill' => true,
                'default_duration_minutes' => 90,
                'pricing_model' => PricingModel::Package,
                'min_duration_minutes' => 60,
                'max_duration_minutes' => 180,
                'sort_order' => 5,
            ],
        );

        $laundryService = Service::query()->updateOrCreate(
            ['slug' => 'ironing-and-folding'],
            [
                'category_id' => $laundryCategory->id,
                'name' => 'Ironing & Folding',
                'description' => 'Steam/dry ironing and neat wardrobe folding at your home.',
                'included_items' => [
                    'Steam or dry ironing of garments',
                    'Wardrobe-ready folding and hanging',
                ],
                'excluded_items' => [
                    'Dry cleaning or chemical stain removal',
                ],
                'active' => true,
                'requires_skill' => false,
                'default_duration_minutes' => 60,
                'pricing_model' => PricingModel::Package,
                'min_duration_minutes' => 60,
                'max_duration_minutes' => 180,
                'sort_order' => 6,
            ],
        );

        ServicePackage::query()->updateOrCreate(
            ['service_id' => $deepHome->id, 'name' => '180 Min 2BHK Deep Clean'],
            [
                'description' => 'Complete deep clean for 2-bedroom apartments.',
                'duration_minutes' => 180,
                'base_price' => '799.00',
                'currency' => 'INR',
                'active' => true,
                'sort_order' => 1,
            ],
        );

        ServicePackage::query()->updateOrCreate(
            ['service_id' => $sofaCleaning->id, 'name' => '5-Seater Sofa Shampoo'],
            [
                'description' => 'Deep vacuum and foam shampoo for up to 5 sofa seats.',
                'duration_minutes' => 90,
                'base_price' => '499.00',
                'currency' => 'INR',
                'active' => true,
                'sort_order' => 1,
            ],
        );

        ServicePackage::query()->updateOrCreate(
            ['service_id' => $laundryService->id, 'name' => '60 Min Ironing Session'],
            [
                'description' => 'Up to 25 garments ironed and folded.',
                'duration_minutes' => 60,
                'base_price' => '149.00',
                'currency' => 'INR',
                'active' => true,
                'sort_order' => 1,
            ],
        );

        $defaultZone = ServiceZone::query()->where('code', 'KTM-CENTRAL')->first();

        if ($defaultZone !== null) {
            foreach ([$basicHome, $kitchen, $bathroom, $deepHome, $sofaCleaning, $laundryService] as $service) {
                ZoneServiceRule::query()->updateOrCreate(
                    ['zone_id' => $defaultZone->id, 'service_id' => $service->id],
                    [
                        'active' => true,
                        'min_notice_minutes' => 60,
                        'instant_enabled' => true,
                        'scheduled_enabled' => true,
                        'capacity_limit' => 20,
                    ],
                );
            }
        }
    }
}
