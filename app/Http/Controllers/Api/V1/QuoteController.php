<?php

namespace App\Http\Controllers\Api\V1;

use App\Domain\Booking\Actions\CreateQuoteAction;
use App\Enums\BookingType;
use App\Http\Requests\Api\V1\CreateQuoteRequest;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\DB;

class QuoteController extends ApiController
{
    /**
     * Create a booking quote (supports service_package_id or duration_minutes).
     *
     * @response array{message: string, data: array{quote_id: string, preferred_worker_id: int|null, zone_id: int, booking_type: string, currency: string, duration_minutes: int, pack_applied: bool, subtotal: float, addons_total: float, discount_total: float, tax_total: float, total: float, expires_at: string, policy_version: string, items: array<int, mixed>, pricing_details: array<string, mixed>}, meta: object, errors: array<never>}
     */
    public function store(CreateQuoteRequest $request, CreateQuoteAction $action): JsonResponse
    {
        /** @var User $customer */
        $customer = $request->user();
        $validated = $request->validated();

        /** @var list<int> $addonIds */
        $addonIds = $validated['addon_ids'] ?? [];

        $packageId = ! empty($validated['service_package_id'])
            ? (int) $validated['service_package_id']
            : null;

        $quote = $action->execute(
            customer: $customer,
            packageId: $packageId,
            durationMinutesRequested: isset($validated['duration_minutes']) ? (int) $validated['duration_minutes'] : null,
            bookingType: BookingType::from((string) $validated['booking_type']),
            addonIds: $addonIds,
            addressId: isset($validated['address_id']) ? (int) $validated['address_id'] : null,
            latitude: isset($validated['latitude']) ? (float) $validated['latitude'] : null,
            longitude: isset($validated['longitude']) ? (float) $validated['longitude'] : null,
            couponCode: $validated['coupon_code'] ?? null,
            idempotencyKey: $validated['idempotency_key'] ?? null,
            preferredWorkerId: isset($validated['preferred_worker_id']) ? (int) $validated['preferred_worker_id'] : null,
        );

        $packApplied = false;
        $packId = isset($validated['customer_pack_id']) ? (int) $validated['customer_pack_id'] : 0;
        if ($packId > 0) {
            $packApplied = DB::table('customer_packs')
                ->join('service_packs', 'customer_packs.service_pack_id', '=', 'service_packs.id')
                ->where('customer_packs.id', $packId)
                ->where('customer_packs.customer_id', $customer->id)
                ->where('customer_packs.status', 'active')
                ->where('customer_packs.remaining_visits', '>', 0)
                ->where('service_packs.duration_minutes', '>=', $quote->duration_minutes)
                ->where(function ($query): void {
                    $query->whereNull('customer_packs.expires_at')
                        ->orWhere('customer_packs.expires_at', '>', now());
                })
                ->exists();
        }

        return $this->success([
            'quote_id' => $quote->id,
            'preferred_worker_id' => $quote->pricing_snapshot['preferred_worker_id'] ?? null,
            'zone_id' => $quote->zone_id,
            'booking_type' => $quote->booking_type->value,
            'currency' => $quote->currency,
            'duration_minutes' => $quote->duration_minutes,
            'pack_applied' => $packApplied,
            'subtotal' => $packApplied ? 0.0 : (float) $quote->subtotal,
            'addons_total' => (float) $quote->addons_total,
            'discount_total' => (float) $quote->discount_total,
            'tax_total' => (float) $quote->tax_total,
            // A redeemed pack covers the package subtotal; only the remaining
            // charges (addons, platform fee, discount, tax) stay payable.
            'total' => $packApplied
                ? max(0.0, round((float) $quote->total_amount - (float) $quote->subtotal, 2))
                : (float) $quote->total_amount,
            'expires_at' => $quote->expires_at->toIso8601String(),
            'policy_version' => $quote->pricing_snapshot['policy_version'] ?? 'v1',
            'items' => $quote->items_snapshot,
            'pricing_details' => $quote->pricing_snapshot,
        ], status: 201);
    }
}
