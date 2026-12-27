<?php

namespace App\Domain\Booking\Actions;

use App\Domain\Booking\Models\BookingQuote;
use App\Domain\Catalog\Actions\ValidateCouponAction;
use App\Domain\Catalog\Models\Addon;
use App\Domain\Catalog\Models\PricingRule;
use App\Domain\Catalog\Models\ServicePackage;
use App\Domain\Catalog\Models\ZoneServiceRule;
use App\Domain\Customer\Models\UserAddress;
use App\Domain\Zone\Actions\ResolveServiceZoneAction;
use App\Domain\Zone\Models\ServiceZone;
use App\Enums\BookingQuoteStatus;
use App\Enums\BookingType;
use App\Models\User;
use App\Settings\BookingSettings;
use App\Settings\PricingSettings;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class CreateQuoteAction
{
    public function __construct(
        private readonly ResolveServiceZoneAction $resolveServiceZone,
    ) {}

    /**
     * @param  array<int, int>  $addonIds
     */
    public function execute(
        User $customer,
        ?int $packageId,
        BookingType $bookingType,
        array $addonIds = [],
        ?int $addressId = null,
        ?float $latitude = null,
        ?float $longitude = null,
        ?string $couponCode = null,
        ?string $idempotencyKey = null,
        ?int $preferredWorkerId = null,
        ?int $durationMinutesRequested = null,
    ): BookingQuote {
        if ($idempotencyKey !== null && $idempotencyKey !== '') {
            /** @var BookingQuote|null $existing */
            $existing = BookingQuote::query()
                ->where('customer_id', $customer->id)
                ->where('idempotency_key', $idempotencyKey)
                ->where('status', BookingQuoteStatus::Valid)
                ->where('expires_at', '>', now())
                ->first();

            if ($existing !== null) {
                return $existing;
            }
        }

        [$zone, $resolvedAddress] = $this->resolveZone($customer, $addressId, $latitude, $longitude);

        $isHourly = $packageId === null;

        if ($isHourly) {
            if ($durationMinutesRequested === null) {
                throw ValidationException::withMessages([
                    'duration_minutes' => ['duration_minutes is required when service_package_id is not provided.'],
                ]);
            }

            // Hourly mode: price prorated from a reference package of a service
            // offered in this zone for the requested booking type.
            $package = $this->resolveHourlyReferencePackage($zone, $bookingType, $durationMinutesRequested);
            $service = $package->service;
            $zoneRule = ZoneServiceRule::query()
                ->where('zone_id', $zone->id)
                ->where('service_id', $service->id)
                ->where('active', true)
                ->first();
        } else {
            /** @var ServicePackage|null $package */
            $package = ServicePackage::query()
                ->where('id', $packageId)
                ->where('active', true)
                ->with(['service.category', 'addons'])
                ->first();

            if ($package === null || $package->service === null || ! $package->service->active) {
                throw ValidationException::withMessages([
                    'service_package_id' => ['Selected service package is unavailable.'],
                ]);
            }

            $service = $package->service;

            /** @var ZoneServiceRule|null $zoneRule */
            $zoneRule = ZoneServiceRule::query()
                ->where('zone_id', $zone->id)
                ->where('service_id', $service->id)
                ->where('active', true)
                ->first();

            if ($zoneRule === null) {
                throw ValidationException::withMessages([
                    'service_package_id' => ['This service is not currently offered in the selected zone.'],
                ]);
            }

            if ($bookingType === BookingType::Instant && ! $zoneRule->instant_enabled) {
                throw ValidationException::withMessages([
                    'booking_type' => ['Instant booking is not enabled for this service in your zone.'],
                ]);
            }

            if ($bookingType === BookingType::Scheduled && ! $zoneRule->scheduled_enabled) {
                throw ValidationException::withMessages([
                    'booking_type' => ['Scheduled booking is not enabled for this service in your zone.'],
                ]);
            }
        }

        $uniqueAddonIds = array_values(array_unique(array_map('intval', $addonIds)));
        $selectedAddons = $package->addons
            ->where('active', true)
            ->whereIn('id', $uniqueAddonIds)
            ->values();

        if (count($uniqueAddonIds) !== $selectedAddons->count()) {
            throw ValidationException::withMessages([
                'addon_ids' => [$uniqueAddonIds, 'One or more selected add-ons are invalid or inactive for this package.'],

            ]);
        }

        $baseDurationMinutes = $isHourly ? (int) $durationMinutesRequested : $package->duration_minutes;
        $durationMinutes = $baseDurationMinutes + (int) $selectedAddons->sum('duration_delta_minutes');

        $rule = $this->resolveEffectivePricingRule($zone->id, $service->id);
        $pricingSettings = app(PricingSettings::class);
        $bookingSettings = app(BookingSettings::class);

        $baseCents = $this->toCents($package->base_price);

        if ($isHourly && $package->duration_minutes > 0) {
            $baseCents = (int) round($baseCents * $baseDurationMinutes / $package->duration_minutes);
        }
        $zoneAdjustmentCents = 0;

        if ($rule !== null) {
            if ($rule->modifier_type === 'percentage') {
                $zoneAdjustmentCents = (int) round($baseCents * ((float) $rule->modifier_value / 100));
            } elseif ($rule->modifier_type === 'fixed_fee') {
                $zoneAdjustmentCents = $this->toCents($rule->modifier_value);
            }
        }

        if ($zoneAdjustmentCents > 0) {
            if (! $pricingSettings->surge_pricing_enabled) {
                $zoneAdjustmentCents = 0;
            } else {
                $maxAdjustmentCents = (int) round($baseCents * max(0.0, (float) $pricingSettings->max_surge_multiplier - 1));
                $zoneAdjustmentCents = min($zoneAdjustmentCents, $maxAdjustmentCents);
            }
        }

        $subtotalCents = max(0, $baseCents + $zoneAdjustmentCents);
        $addonsCents = $selectedAddons->sum(fn (Addon $addon): int => $this->toCents($addon->price));
        $platformFeeCents = $rule?->platform_fee_amount === null && $pricingSettings->platform_fee_type === 'percentage'
            ? (int) round(($subtotalCents + $addonsCents) * ((float) $pricingSettings->platform_fee_amount / 100))
            : $this->toCents($rule->platform_fee_amount ?? $pricingSettings->platform_fee_amount);
        $discountCents = 0;
        $appliedCoupon = null;
        if (filled($couponCode)) {
            $couponResult = app(ValidateCouponAction::class)->execute(
                user: $customer,
                rawCode: (string) $couponCode,
                orderSubtotalCents: $subtotalCents + $addonsCents,
            );
            $appliedCoupon = $couponResult['coupon'];
            $discountCents = $couponResult['discount_cents'];
        }
        $appliedCoupon = null;
        if (filled($couponCode)) {
            $couponResult = app(ValidateCouponAction::class)->execute(
                user: $customer,
                rawCode: (string) $couponCode,
                orderSubtotalCents: $subtotalCents + $addonsCents,
            );
            $appliedCoupon = $couponResult['coupon'];
            $discountCents = $couponResult['discount_cents'];
        }

        $taxableCents = max(0, $subtotalCents + $addonsCents + $platformFeeCents - $discountCents);
        $taxRatePercent = (float) ($rule->tax_rate_percent ?? $pricingSettings->default_tax_rate);
        $taxCents = $taxRatePercent > 0
            ? (int) round($taxableCents * ($taxRatePercent / 100))
            : 0;

        $totalCents = $taxableCents + $taxCents;
        $minimumCents = $this->toCents($pricingSettings->minimum_booking_amount);

        if ($totalCents < $minimumCents) {
            throw ValidationException::withMessages([
                ($isHourly ? 'duration_minutes' : 'service_package_id') => ['Booking total does not meet the minimum order amount.'],
            ]);
        }

        $policyVersion = $rule->policy_version ?? 'v1';

        $itemsSnapshot = [
            'service' => [
                'id' => $service->id,
                'name' => $service->name,
                'slug' => $service->slug,
            ],
            'package' => [
                'id' => $package->id,
                'name' => $package->name,
                'duration_minutes' => $baseDurationMinutes,
                'base_price' => $this->fromCents($baseCents),
            ],
            'addons' => $selectedAddons->map(fn (Addon $addon): array => [
                'id' => $addon->id,
                'name' => $addon->name,
                'duration_delta_minutes' => $addon->duration_delta_minutes,
                'price' => $this->fromCents($this->toCents($addon->price)),
            ])->values()->all(),
        ];

        $pricingSnapshot = [
            'policy_version' => $policyVersion,
            'coupon_id' => $appliedCoupon?->id,
            'coupon_code' => $appliedCoupon?->code,
            'pricing_rule_id' => $rule?->id,
            'pricing_rule_code' => $rule?->code,
            'zone_adjustment' => $this->fromCents($zoneAdjustmentCents),
            'platform_fee' => $this->fromCents($platformFeeCents),
            'tax_label' => $pricingSettings->tax_label,
            'tax_rate_percent' => number_format($taxRatePercent, 2, '.', ''),
            'tax_mode' => $pricingSettings->default_tax_mode,
            'preferred_worker_id' => $preferredWorkerId,
        ];

        return DB::transaction(fn (): BookingQuote => BookingQuote::query()->create([
            'customer_id' => $customer->id,
            'address_id' => $resolvedAddress?->id,
            'zone_id' => $zone->id,
            'booking_type' => $bookingType,
            'currency' => $package->currency,
            'items_snapshot' => $itemsSnapshot,
            'pricing_snapshot' => $pricingSnapshot,
            'duration_minutes' => $durationMinutes,
            'subtotal' => $this->fromCents($subtotalCents),
            'addons_total' => $this->fromCents($addonsCents),
            'discount_total' => $this->fromCents($discountCents),
            'tax_total' => $this->fromCents($taxCents),
            'total_amount' => $this->fromCents($totalCents),
            'status' => BookingQuoteStatus::Valid,
            'expires_at' => now()->addMinutes($bookingSettings->quote_expiry_minutes),
            'idempotency_key' => $idempotencyKey ?: Str::uuid()->toString(),
        ]));
    }

    private function resolveHourlyReferencePackage(ServiceZone $zone, BookingType $bookingType, int $durationMinutesRequested): ServicePackage
    {
        $rules = ZoneServiceRule::query()
            ->where('zone_id', $zone->id)
            ->where('active', true)
            ->when($bookingType === BookingType::Instant, fn ($q) => $q->where('instant_enabled', true))
            ->when($bookingType === BookingType::Scheduled, fn ($q) => $q->where('scheduled_enabled', true))
            ->orderBy('id')
            ->with(['service' => fn ($q) => $q->where('active', true)])
            ->get();

        foreach ($rules as $rule) {
            $service = $rule->service;

            if ($service === null) {
                continue;
            }

            if (($service->min_duration_minutes !== null && $durationMinutesRequested < $service->min_duration_minutes)
                || ($service->max_duration_minutes !== null && $durationMinutesRequested > $service->max_duration_minutes)) {
                continue;
            }

            $package = $service->packages()
                ->where('active', true)
                ->with(['service.category', 'addons'])
                ->orderBy('sort_order')
                ->first();

            if ($package !== null) {
                return $package;
            }
        }

        throw ValidationException::withMessages([
            'duration_minutes' => ['Hourly booking is not currently offered in your zone.'],
        ]);
    }

    /**
     * @return array{0: ServiceZone, 1: UserAddress|null}
     */
    private function resolveZone(
        User $customer,
        ?int $addressId,
        ?float $latitude,
        ?float $longitude,
    ): array {
        $address = null;

        if ($addressId !== null) {
            /** @var UserAddress|null $address */
            $address = UserAddress::query()
                ->where('id', $addressId)
                ->where('user_id', $customer->id)
                ->first();

            if ($address === null) {
                throw ValidationException::withMessages([
                    'address_id' => ['Selected address was not found.'],
                ]);
            }

            $latitude = (float) $address->latitude;
            $longitude = (float) $address->longitude;
        }

        if ($latitude === null || $longitude === null) {
            throw ValidationException::withMessages([
                'address_id' => ['Either address_id or latitude/longitude coordinates are required.'],
            ]);
        }

        $resolved = $this->resolveServiceZone->execute($latitude, $longitude);

        if (! $resolved['covered'] || $resolved['zone'] === null) {
            throw ValidationException::withMessages([
                'address_id' => ['The selected location is outside our active service coverage.'],
            ]);
        }

        return [$resolved['zone'], $address];
    }

    private function resolveEffectivePricingRule(int $zoneId, int $serviceId): ?PricingRule
    {
        $now = now();

        $rules = PricingRule::query()
            ->where('active', true)
            ->where('effective_from', '<=', $now)
            ->where(function ($query) use ($now): void {
                $query->whereNull('effective_until')
                    ->orWhere('effective_until', '>=', $now);
            })
            ->where(function ($query) use ($zoneId): void {
                $query->whereNull('zone_id')->orWhere('zone_id', $zoneId);
            })
            ->where(function ($query) use ($serviceId): void {
                $query->whereNull('service_id')->orWhere('service_id', $serviceId);
            })
            ->orderByDesc('effective_from')
            ->get();

        return $rules->sortByDesc(function (PricingRule $rule) use ($zoneId, $serviceId): int {
            $score = 0;
            if ($rule->zone_id === $zoneId) {
                $score += 2;
            }
            if ($rule->service_id === $serviceId) {
                $score += 1;
            }

            return $score;
        })->first();
    }

    private function toCents(string|int|float $amount): int
    {
        return (int) round(((float) $amount) * 100);
    }

    private function fromCents(int $cents): string
    {
        return number_format($cents / 100, 2, '.', '');
    }
}
