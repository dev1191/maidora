<?php

namespace App\Domain\Growth\Actions;

use App\Domain\Catalog\Models\Coupon;
use Illuminate\Support\Facades\DB;

class SaveCouponAction
{
    /**
     * @param  array<string, mixed>  $data
     */
    public function execute(array $data, ?Coupon $coupon = null, ?int $createdBy = null): Coupon
    {
        return DB::transaction(function () use ($data, $coupon, $createdBy): Coupon {
            $attributes = [
                'code' => $data['code'],
                'name' => $data['name'],
                'description' => $data['description'] ?? null,
                'discount_type' => $data['discount_type'],
                'discount_value' => $data['discount_value'],
                'max_discount_amount' => $data['max_discount_amount'] ?? null,
                'min_booking_amount' => $data['min_booking_amount'] ?? null,
                'usage_limit_total' => $data['usage_limit_total'] ?? null,
                'usage_limit_per_user' => $data['usage_limit_per_user'] ?? null,
                'first_booking_only' => (bool) $data['first_booking_only'],
                'starts_at' => $data['starts_at'] ?? null,
                'expires_at' => $data['expires_at'] ?? null,
                'is_active' => (bool) $data['is_active'],
            ];

            if ($coupon === null) {
                $attributes['created_by'] = $createdBy;
                $coupon = Coupon::query()->create($attributes);
            } else {
                $coupon->update($attributes);
            }

            $coupon->categories()->sync($data['category_ids'] ?? []);
            $coupon->services()->sync($data['service_ids'] ?? []);

            return $coupon;
        });
    }
}
