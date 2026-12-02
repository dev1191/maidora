<?php

namespace Database\Seeders;

use App\Domain\Catalog\Models\Coupon;
use App\Domain\Catalog\Models\ServiceCategory;
use App\Enums\CouponDiscountType;
use Illuminate\Database\Seeder;

class CouponSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $homeCategoryId = ServiceCategory::query()
            ->where('slug', 'home-cleaning')
            ->value('id');

        $kitchenBathCategoryId = ServiceCategory::query()
            ->where('slug', 'kitchen-and-bathroom')
            ->value('id');

        $coupons = [
            [
                'code' => 'WELCOME20',
                'name' => 'Welcome 20% Off',
                'description' => '20% off on your first Maidora booking (up to 300).',
                'discount_type' => CouponDiscountType::Percentage,
                'discount_value' => '20.00',
                'max_discount_amount' => '300.00',
                'min_booking_amount' => '500.00',
                'usage_limit_total' => null,
                'usage_limit_per_user' => 1,
                'first_booking_only' => true,
                'starts_at' => now()->subDay(),
                'expires_at' => now()->addYear(),
                'is_active' => true,
                'category_ids' => [],
                'service_ids' => [],
            ],
            [
                'code' => 'MAIDORA150',
                'name' => 'Flat 150 Off',
                'description' => 'Flat 150 off on bookings of 800 or more.',
                'discount_type' => CouponDiscountType::Fixed,
                'discount_value' => '150.00',
                'max_discount_amount' => null,
                'min_booking_amount' => '800.00',
                'usage_limit_total' => 500,
                'usage_limit_per_user' => 2,
                'first_booking_only' => false,
                'starts_at' => now()->subDay(),
                'expires_at' => now()->addMonths(6),
                'is_active' => true,
                'category_ids' => [],
                'service_ids' => [],
            ],
            [
                'code' => 'KITCHEN15',
                'name' => 'Kitchen & Bath 15% Off',
                'description' => '15% off on Kitchen & Bathroom cleaning services.',
                'discount_type' => CouponDiscountType::Percentage,
                'discount_value' => '15.00',
                'max_discount_amount' => '250.00',
                'min_booking_amount' => '600.00',
                'usage_limit_total' => 250,
                'usage_limit_per_user' => 2,
                'first_booking_only' => false,
                'starts_at' => now()->subDay(),
                'expires_at' => now()->addMonths(6),
                'is_active' => true,
                'category_ids' => $kitchenBathCategoryId !== null ? [(int) $kitchenBathCategoryId] : [],
                'service_ids' => [],
            ],
            [
                'code' => 'HOMECARE10',
                'name' => 'Home Cleaning 10% Off',
                'description' => '10% off on Home Cleaning services.',
                'discount_type' => CouponDiscountType::Percentage,
                'discount_value' => '10.00',
                'max_discount_amount' => '200.00',
                'min_booking_amount' => '400.00',
                'usage_limit_total' => null,
                'usage_limit_per_user' => 3,
                'first_booking_only' => false,
                'starts_at' => now()->subDay(),
                'expires_at' => now()->addMonths(6),
                'is_active' => true,
                'category_ids' => $homeCategoryId !== null ? [(int) $homeCategoryId] : [],
                'service_ids' => [],
            ],
        ];

        foreach ($coupons as $data) {
            $categoryIds = $data['category_ids'];
            $serviceIds = $data['service_ids'];
            unset($data['category_ids'], $data['service_ids']);

            $coupon = Coupon::query()->updateOrCreate(
                ['code' => $data['code']],
                $data,
            );

            $coupon->categories()->sync($categoryIds);
            $coupon->services()->sync($serviceIds);
        }
    }
}
