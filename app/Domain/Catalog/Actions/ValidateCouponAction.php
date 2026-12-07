<?php

namespace App\Domain\Catalog\Actions;

use App\Domain\Catalog\Models\Coupon;
use App\Domain\Catalog\Models\CouponUsage;
use App\Enums\CouponDiscountType;
use App\Models\User;
use Illuminate\Validation\ValidationException;

class ValidateCouponAction
{
    /**
     * Validate a coupon code for a user and order subtotal (in cents).
     *
     * @return array{coupon: Coupon, discount_cents: int}
     */
    public function execute(User $user, string $rawCode, int $orderSubtotalCents): array
    {
        $code = strtoupper(trim($rawCode));

        /** @var Coupon|null $coupon */
        $coupon = Coupon::query()
            ->whereRaw('UPPER(code) = ?', [$code])
            ->first();

        if ($coupon === null || ! $coupon->is_active) {
            throw ValidationException::withMessages([
                'coupon_code' => ['This coupon code is invalid or inactive.'],
            ]);
        }

        if ($coupon->starts_at !== null && $coupon->starts_at->isFuture()) {
            throw ValidationException::withMessages([
                'coupon_code' => ['This coupon is not active yet.'],
            ]);
        }

        if ($coupon->expires_at !== null && $coupon->expires_at->isPast()) {
            throw ValidationException::withMessages([
                'coupon_code' => ['This coupon has expired.'],
            ]);
        }

        if ($coupon->usage_limit_total !== null && $coupon->used_count >= $coupon->usage_limit_total) {
            throw ValidationException::withMessages([
                'coupon_code' => ['This coupon has reached its usage limit.'],
            ]);
        }

        if ($coupon->usage_limit_per_user !== null) {
            $userUses = CouponUsage::query()
                ->where('coupon_id', $coupon->id)
                ->where('user_id', $user->id)
                ->count();

            if ($userUses >= $coupon->usage_limit_per_user) {
                throw ValidationException::withMessages([
                    'coupon_code' => ['You have already used this coupon the maximum number of times.'],
                ]);
            }
        }

        $minOrderCents = (int) round(((float) $coupon->min_booking_amount) * 100);
        if ($orderSubtotalCents < $minOrderCents) {
            throw ValidationException::withMessages([
                'coupon_code' => ['Order amount does not meet the minimum required for this coupon.'],
            ]);
        }

        $discountCents = match ($coupon->discount_type) {
            CouponDiscountType::Percentage => (int) round($orderSubtotalCents * (((float) $coupon->discount_value) / 100)),
            CouponDiscountType::Fixed => (int) round(((float) $coupon->discount_value) * 100),
        };

        if ($coupon->max_discount_amount !== null) {
            $maxDiscountCents = (int) round(((float) $coupon->max_discount_amount) * 100);
            $discountCents = min($discountCents, $maxDiscountCents);
        }

        $discountCents = max(0, min($discountCents, $orderSubtotalCents));

        return [
            'coupon' => $coupon,
            'discount_cents' => $discountCents,
        ];
    }
}
