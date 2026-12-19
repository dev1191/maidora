<?php

namespace Database\Seeders;

use App\Domain\Catalog\Models\ServicePack;
use Illuminate\Database\Seeder;

class ServicePackSeeder extends Seeder
{
    public function run(): void
    {
        $packs = [
            [
                'name' => 'Starter Pack',
                'description' => '60 min x 3 visits at ₹33/visit',
                'visit_count' => 3,
                'duration_minutes' => 60,
                'validity_days' => 30,
                'price' => 99,
                'original_price' => 897,
                'is_active' => true,
            ],
            [
                'name' => 'Regular Home Help Pack',
                'description' => '60 min x 6 visits at ₹82/visit',
                'visit_count' => 6,
                'duration_minutes' => 60,
                'validity_days' => 45,
                'price' => 499,
                'original_price' => 1194,
                'is_active' => true,
            ],
            [
                'name' => 'Family Care Pack',
                'description' => '60 min x 10 visits at ₹90/visit',
                'visit_count' => 10,
                'duration_minutes' => 60,
                'validity_days' => 60,
                'price' => 899,
                'original_price' => 1990,
                'is_active' => true,
            ],
        ];

        foreach ($packs as $pack) {
            ServicePack::query()->updateOrCreate(
                ['name' => $pack['name']],
                $pack,
            );
        }
    }
}
