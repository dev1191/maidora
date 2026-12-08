<?php

namespace Database\Seeders;

use App\Domain\Catalog\Models\ServicePack;
use Illuminate\Database\Seeder;

class ServicePackSeeder extends Seeder
{
    public function run(): void
    {
        ServicePack::query()->updateOrCreate(
            ['name' => 'Starter Pack'],
            [
                'description' => '60 min x 3 visits at ₹33/visit',
                'visit_count' => 3,
                'duration_minutes' => 60,
                'validity_days' => 30,
                'price' => 99,
                'original_price' => 897,
                'is_active' => true,
            ],
        );
    }
}
