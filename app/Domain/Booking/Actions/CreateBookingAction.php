<?php

namespace App\Domain\Booking\Actions;

use App\Domain\Booking\Models\Booking;
use App\Domain\Booking\Models\BookingItem;
use App\Domain\Booking\Models\BookingQuote;
use App\Domain\Booking\Models\BookingStatusHistory;
use App\Domain\Catalog\Models\Coupon;
use App\Domain\Catalog\Models\CouponUsage;
use App\Domain\Customer\Models\UserAddress;
use App\Domain\Zone\Models\ServiceZone;
use App\Enums\BookingItemType;
use App\Enums\BookingQuoteStatus;
use App\Enums\BookingStatus;
use App\Enums\BookingType;
use App\Enums\PaymentStatus;
use App\Events\DashboardMetricsUpdated;
use App\Events\DispatchUpdated;
use App\Models\User;
use App\Notifications\NewBookingAdminNotification;
use Carbon\CarbonImmutable;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Notification;
use Illuminate\Validation\ValidationException;

class CreateBookingAction
{
    public function __construct(
        private readonly GenerateScheduledSlotsAction $slotsAction,
    ) {}

    public function execute(
        User $customer,
        string $quoteId,
        ?int $addressId = null,
        ?string $scheduledStartAt = null,
        ?string $idempotencyKey = null,
        ?int $customerPackId = null,
        ?int $preferredWorkerId = null,
    ): Booking {
        if ($idempotencyKey !== null && $idempotencyKey !== '') {
            /** @var Booking|null $existing */
            $existing = Booking::query()
                ->where('customer_id', $customer->id)
                ->where('idempotency_key', $idempotencyKey)
                ->with(['items', 'statusHistory'])
                ->first();

            if ($existing !== null) {
                return $existing;
            }
        }

        /** @var array{ok: true, booking: Booking}|array{ok: false, field: string, message: string} $outcome */
        $outcome = DB::transaction(function () use (
            $customer,
            $quoteId,
            $addressId,
            $scheduledStartAt,
            $idempotencyKey,
            $customerPackId,
            $preferredWorkerId,
        ): array {
            /** @var BookingQuote|null $quote */
            $quote = BookingQuote::query()
                ->where('id', $quoteId)
                ->lockForUpdate()
                ->first();

            if ($quote === null || $quote->customer_id !== $customer->id) {
                return ['ok' => false, 'field' => 'quote_id', 'message' => 'Quote was not found.'];
            }

            if ($quote->status !== BookingQuoteStatus::Valid) {
                return ['ok' => false, 'field' => 'quote_id', 'message' => 'Quote has already been consumed or invalidated.'];
            }

            if ($quote->isExpired()) {
                $quote->update(['status' => BookingQuoteStatus::Expired]);

                return ['ok' => false, 'field' => 'quote_id', 'message' => 'Quote has expired. Please request a fresh quote.'];
            }

            $packApplied = false;

            if ($customerPackId !== null) {
                $pack = DB::table('customer_packs')
                    ->join('service_packs', 'customer_packs.service_pack_id', '=', 'service_packs.id')
                    ->where('customer_packs.id', $customerPackId)
                    ->where('customer_packs.customer_id', $customer->id)
                    ->select([
                        'customer_packs.id',
                        'customer_packs.status',
                        'customer_packs.remaining_visits',
                        'customer_packs.expires_at',
                        'service_packs.duration_minutes as pack_duration_minutes',
                    ])
                    ->lockForUpdate()
                    ->first();

                if ($pack === null || $pack->status !== 'active' || (int) $pack->remaining_visits <= 0) {
                    return ['ok' => false, 'field' => 'customer_pack_id', 'message' => 'Selected pack is not active or has no visits remaining.'];
                }

                if ($pack->expires_at !== null && now()->greaterThan($pack->expires_at)) {
                    return ['ok' => false, 'field' => 'customer_pack_id', 'message' => 'Selected pack has expired.'];
                }

                if ((int) $pack->pack_duration_minutes < (int) $quote->duration_minutes) {
                    return ['ok' => false, 'field' => 'customer_pack_id', 'message' => 'Selected pack does not cover the requested booking duration.'];
                }

                $newRemaining = (int) $pack->remaining_visits - 1;
                DB::table('customer_packs')
                    ->where('id', $customerPackId)
                    ->update([
                        'remaining_visits' => $newRemaining,
                        'status' => $newRemaining === 0 ? 'exhausted' : 'active',
                        'updated_at' => now(),
                    ]);

                $packApplied = true;
            }

            $resolvedAddressId = $addressId ?? $quote->address_id;

            if ($resolvedAddressId === null) {
                throw ValidationException::withMessages([
                    'address_id' => ['A saved address is required to confirm booking.'],
                ]);
            }

            /** @var UserAddress|null $address */
            $address = UserAddress::query()
                ->where('id', $resolvedAddressId)
                ->where('user_id', $customer->id)
                ->first();

            if ($address === null) {
                throw ValidationException::withMessages([
                    'address_id' => ['Selected address was not found.'],
                ]);
            }

            /** @var ServiceZone $zone */
            $zone = ServiceZone::query()->findOrFail($quote->zone_id);

            $scheduledStartUtc = null;
            $scheduledEndUtc = null;

            /** @var array<string, mixed> $serviceSnapshot */
            $serviceSnapshot = $quote->items_snapshot['service'] ?? [];
            $serviceId = (int) ($serviceSnapshot['id'] ?? 0);

            if ($quote->booking_type === BookingType::Scheduled) {
                if ($scheduledStartAt === null || $scheduledStartAt === '') {
                    throw ValidationException::withMessages([
                        'scheduled_start_at' => ['scheduled_start_at is required for scheduled bookings.'],
                    ]);
                }

                $scheduledStartUtc = CarbonImmutable::parse($scheduledStartAt)->utc();
                $scheduledEndUtc = $this->slotsAction->assertSlotAvailable(
                    $zone,
                    $serviceId,
                    $scheduledStartUtc,
                    $quote->duration_minutes,
                );
            }

            $quote->update([
                'status' => BookingQuoteStatus::Consumed,
                'consumed_at' => now(),
            ]);

            // A redeemed pack covers the package subtotal; only the remaining
            // charges (addons, platform fee, discount, tax) stay payable.
            $payableTotal = $packApplied
                ? max(0.0, round((float) $quote->total_amount - (float) $quote->subtotal, 2))
                : (float) $quote->total_amount;

            $booking = Booking::query()->create([
                'booking_number' => $this->generateBookingNumber(),
                'preferred_worker_id' => $preferredWorkerId ?? (isset($quote->pricing_snapshot['preferred_worker_id']) ? (int) $quote->pricing_snapshot['preferred_worker_id'] : null),
                'customer_id' => $customer->id,
                'address_id' => $address->id,
                'zone_id' => $zone->id,
                'quote_id' => $quote->id,
                'booking_type' => $quote->booking_type,
                'scheduled_start_at' => $scheduledStartUtc,
                'scheduled_end_at' => $scheduledEndUtc,
                'duration_minutes' => $quote->duration_minutes,
                'status' => BookingStatus::Pending,
                'currency' => $quote->currency,
                'subtotal' => $packApplied ? '0.00' : $quote->subtotal,
                'addon_total' => $quote->addons_total,
                'discount_total' => $quote->discount_total,
                'tax_total' => $quote->tax_total,
                'total_amount' => number_format($payableTotal, 2, '.', ''),
                'pricing_snapshot' => array_merge($quote->pricing_snapshot ?? [], $packApplied ? [
                    'pack_customer_pack_id' => $customerPackId,
                    'pack_subtotal_covered' => number_format((float) $quote->subtotal, 2, '.', ''),
                ] : []),
                'address_snapshot' => [
                    'label' => $address->label,
                    'address_text' => $address->address_text,
                    'latitude' => (float) $address->latitude,
                    'longitude' => (float) $address->longitude,
                    'instructions' => $address->instructions,
                ],
                'payment_status' => $packApplied && $payableTotal <= 0.0
                    ? PaymentStatus::Paid
                    : PaymentStatus::Unpaid,
                'idempotency_key' => $idempotencyKey ?: null,
                'version' => 1,
            ]);

            /** @var array<string, mixed> $packageSnapshot */
            $packageSnapshot = $quote->items_snapshot['package'] ?? [];

            BookingItem::query()->create([
                'booking_id' => $booking->id,
                'service_id' => $serviceId,
                'package_id' => isset($packageSnapshot['id']) ? (int) $packageSnapshot['id'] : null,
                'addon_id' => null,
                'item_type' => BookingItemType::Package,
                'name_snapshot' => (string) ($packageSnapshot['name'] ?? 'Service Package'),
                'duration_minutes' => (int) ($packageSnapshot['duration_minutes'] ?? $quote->duration_minutes),
                'quantity' => 1,
                'unit_price' => (string) ($packageSnapshot['base_price'] ?? $quote->subtotal),
                'total_price' => (string) ($packageSnapshot['base_price'] ?? $quote->subtotal),
                'metadata_snapshot' => $packageSnapshot,
            ]);

            /** @var array<int, array<string, mixed>> $addonsSnapshot */
            $addonsSnapshot = $quote->items_snapshot['addons'] ?? [];

            foreach ($addonsSnapshot as $addon) {
                BookingItem::query()->create([
                    'booking_id' => $booking->id,
                    'service_id' => $serviceId,
                    'package_id' => null,
                    'addon_id' => isset($addon['id']) ? (int) $addon['id'] : null,
                    'item_type' => BookingItemType::Addon,
                    'name_snapshot' => (string) ($addon['name'] ?? 'Add-on'),
                    'duration_minutes' => (int) ($addon['duration_delta_minutes'] ?? 0),
                    'quantity' => 1,
                    'unit_price' => (string) ($addon['price'] ?? '0.00'),
                    'total_price' => (string) ($addon['price'] ?? '0.00'),
                    'metadata_snapshot' => $addon,
                ]);
            }

            BookingStatusHistory::query()->create([
                'booking_id' => $booking->id,
                'from_status' => null,
                'to_status' => BookingStatus::Pending,
                'actor_type' => 'customer',
                'actor_id' => $customer->id,
                'reason_code' => 'booking_created',
                'metadata' => [
                    'quote_id' => $quote->id,
                ],
                'created_at' => now(),
            ]);

            $couponId = $quote->pricing_snapshot['coupon_id'] ?? null;
            if ($couponId !== null) {
                CouponUsage::query()->create([
                    'coupon_id' => (int) $couponId,
                    'user_id' => $customer->id,
                    'booking_id' => $booking->id,
                    'discount_amount' => $booking->discount_total,
                    'used_at' => now(),
                ]);

                Coupon::query()->whereKey((int) $couponId)->increment('used_count');
            }

            return ['ok' => true, 'booking' => $booking->load(['items', 'statusHistory'])];
        });

        event(new DashboardMetricsUpdated);

        if (! $outcome['ok']) {
            throw ValidationException::withMessages([
                $outcome['field'] => [$outcome['message']],
            ]);
        }

        $booking = $outcome['booking'];

        try {
            $admins = User::permission('bookings.view')->get();
            if ($admins->isNotEmpty()) {
                Notification::send($admins, new NewBookingAdminNotification($booking));
            }
        } catch (\Throwable) {
        }

        try {
            DispatchUpdated::dispatch($booking->id, $booking->status->value);
        } catch (\Throwable) {
        }

        return $booking;
    }

    private function generateBookingNumber(): string
    {
        do {
            $number = booking_code('BK');
        } while (Booking::query()->where('booking_number', $number)->exists());

        return $number;
    }
}
