<?php

namespace App\Http\Controllers\Api\V1;

use App\Domain\Catalog\Actions\ValidateCouponAction;
use App\Models\User;
use Dedoc\Scramble\Attributes\Group;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

#[Group('Customer - Coupons')]
class CouponController extends ApiController
{
    /**
     * Validate a coupon code against an order subtotal before creating a quote.
     */
    public function validateCode(Request $request, ValidateCouponAction $action): JsonResponse
    {
        $validated = $request->validate([
            'coupon_code' => ['required', 'string', 'max:64'],
            'order_subtotal' => ['required', 'numeric', 'min:0'],
        ]);

        /** @var User $user */
        $user = $request->user();
        $subtotalCents = (int) round(((float) $validated['order_subtotal']) * 100);

        $result = $action->execute(
            user: $user,
            rawCode: (string) $validated['coupon_code'],
            orderSubtotalCents: $subtotalCents,
        );

        return $this->success([
            'coupon_code' => $result['coupon']->code,
            'discount_type' => $result['coupon']->discount_type->value,
            'discount_value' => (float) $result['coupon']->discount_value,
            'discount_amount' => round($result['discount_cents'] / 100, 2),
        ]);
    }
}
