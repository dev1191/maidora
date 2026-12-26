<?php

declare(strict_types=1);

namespace App\Domain\Catalog\Services;

use App\Domain\Catalog\Models\Coupon;
use App\Domain\Catalog\Models\Service;
use App\Domain\Catalog\Models\ServiceCategory;
use App\Enums\CouponDiscountType;
use Illuminate\Support\Facades\DB;

class AdminCouponService
{
    /**
     * @return array<string, mixed>
     */
    public function indexData(): array
    {
        $coupons = Coupon::query()
            ->with([
                'categories:id,name',
                'services:id,name',
                'creator:id,name',
            ])
            ->withCount('usages')
            ->latest('id')
            ->get()
            ->map(fn (Coupon $coupon): array => [
                'id' => $coupon->id,
                'code' => $coupon->code,
                'name' => $coupon->name,
                'description' => $coupon->description,
                'discount_type' => $coupon->discount_type->value,
                'discount_value' => (float) $coupon->discount_value,
                'max_discount_amount' => $coupon->max_discount_amount !== null ? (float) $coupon->max_discount_amount : null,
                'min_booking_amount' => $coupon->min_booking_amount !== null ? (float) $coupon->min_booking_amount : null,
                'usage_limit_total' => $coupon->usage_limit_total,
                'usage_limit_per_user' => $coupon->usage_limit_per_user,
                'used_count' => $coupon->used_count,
                'usages_count' => $coupon->usages_count,
                'first_booking_only' => $coupon->first_booking_only,
                'starts_at' => $coupon->starts_at,
                'expires_at' => $coupon->expires_at,
                'is_active' => $coupon->is_active,
                'is_currently_valid' => $coupon->isCurrentlyValid(),
                'created_by_name' => $coupon->creator?->name,
                'category_ids' => $coupon->categories->pluck('id')->values()->all(),
                'category_names' => $coupon->categories->pluck('name')->values()->all(),
                'service_ids' => $coupon->services->pluck('id')->values()->all(),
                'service_names' => $coupon->services->pluck('name')->values()->all(),
            ]);

        return [
            'coupons' => $coupons,
            'categories' => ServiceCategory::query()->orderBy('name')->get(['id', 'name']),
            'services' => Service::query()->orderBy('name')->get(['id', 'name']),
            'discountTypes' => collect(CouponDiscountType::cases())->map(fn (CouponDiscountType $type): array => [
                'value' => $type->value,
                'label' => $type === CouponDiscountType::Percentage ? 'Percentage (%)' : 'Fixed Amount',
            ])->values()->all(),
        ];
    }

    /**
     * @param  array<string, mixed>  $validated
     */
    public function create(array $validated, ?int $createdBy): Coupon
    {
        return DB::transaction(function () use ($validated, $createdBy): Coupon {
            $coupon = Coupon::query()->create([
                'code' => $validated['code'],
                'name' => $validated['name'],
                'description' => $validated['description'] ?? null,
                'discount_type' => $validated['discount_type'],
                'discount_value' => $validated['discount_value'],
                'max_discount_amount' => $validated['max_discount_amount'] ?? null,
                'min_booking_amount' => $validated['min_booking_amount'] ?? null,
                'usage_limit_total' => $validated['usage_limit_total'] ?? null,
                'usage_limit_per_user' => $validated['usage_limit_per_user'] ?? null,
                'first_booking_only' => (bool) $validated['first_booking_only'],
                'starts_at' => $validated['starts_at'] ?? null,
                'expires_at' => $validated['expires_at'] ?? null,
                'is_active' => (bool) $validated['is_active'],
                'created_by' => $createdBy,
            ]);

            $coupon->categories()->sync($validated['category_ids'] ?? []);
            $coupon->services()->sync($validated['service_ids'] ?? []);

            return $coupon;
        });
    }

    /**
     * @param  array<string, mixed>  $validated
     */
    public function update(Coupon $coupon, array $validated): Coupon
    {
        return DB::transaction(function () use ($coupon, $validated): Coupon {
            $coupon->update([
                'code' => $validated['code'],
                'name' => $validated['name'],
                'description' => $validated['description'] ?? null,
                'discount_type' => $validated['discount_type'],
                'discount_value' => $validated['discount_value'],
                'max_discount_amount' => $validated['max_discount_amount'] ?? null,
                'min_booking_amount' => $validated['min_booking_amount'] ?? null,
                'usage_limit_total' => $validated['usage_limit_total'] ?? null,
                'usage_limit_per_user' => $validated['usage_limit_per_user'] ?? null,
                'first_booking_only' => (bool) $validated['first_booking_only'],
                'starts_at' => $validated['starts_at'] ?? null,
                'expires_at' => $validated['expires_at'] ?? null,
                'is_active' => (bool) $validated['is_active'],
            ]);

            $coupon->categories()->sync($validated['category_ids'] ?? []);
            $coupon->services()->sync($validated['service_ids'] ?? []);

            return $coupon->refresh();
        });
    }

    public function toggle(Coupon $coupon): void
    {
        $coupon->update(['is_active' => ! $coupon->is_active]);
    }

    public function delete(Coupon $coupon): void
    {
        $coupon->delete();
    }
}
