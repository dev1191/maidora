<?php

namespace App\Http\Controllers\Api\V1;

use App\Domain\Booking\Actions\CreateQuoteAction;
use App\Enums\BookingType;
use App\Http\Requests\Api\V1\CreateQuoteRequest;
use App\Models\User;
use Illuminate\Http\JsonResponse;

class QuoteController extends ApiController
{
    public function store(CreateQuoteRequest $request, CreateQuoteAction $action): JsonResponse
    {
        /** @var User $customer */
        $customer = $request->user();
        $validated = $request->validated();

        /** @var list<int> $addonIds */
        $addonIds = $validated['addon_ids'] ?? [];

        $quote = $action->execute(
            customer: $customer,
            packageId: (int) $validated['service_package_id'],
            bookingType: BookingType::from((string) $validated['booking_type']),
            addonIds: $addonIds,
            addressId: isset($validated['address_id']) ? (int) $validated['address_id'] : null,
            latitude: isset($validated['latitude']) ? (float) $validated['latitude'] : null,
            longitude: isset($validated['longitude']) ? (float) $validated['longitude'] : null,
            couponCode: $validated['coupon_code'] ?? null,
            idempotencyKey: $validated['idempotency_key'] ?? null,
        );

        return $this->success([
            'quote_id' => $quote->id,
            'zone_id' => $quote->zone_id,
            'booking_type' => $quote->booking_type->value,
            'currency' => $quote->currency,
            'duration_minutes' => $quote->duration_minutes,
            'subtotal' => (float) $quote->subtotal,
            'addons_total' => (float) $quote->addons_total,
            'discount_total' => (float) $quote->discount_total,
            'tax_total' => (float) $quote->tax_total,
            'total' => (float) $quote->total_amount,
            'expires_at' => $quote->expires_at->toIso8601String(),
            'policy_version' => $quote->pricing_snapshot['policy_version'] ?? 'v1',
            'items' => $quote->items_snapshot,
            'pricing_details' => $quote->pricing_snapshot,
        ], status: 201);
    }
}
