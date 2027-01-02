<?php

declare(strict_types=1);

namespace App\Http\Controllers\Api\V1;

use App\Domain\Booking\Models\Booking;
use App\Domain\Catalog\Models\ServicePack;
use App\Domain\Customer\Models\UserAddress;
use App\Domain\Worker\Models\WorkerProfile;
use App\Domain\Zone\Actions\ResolveServiceZoneAction;
use App\Domain\Zone\Models\ServiceZone;
use App\Enums\BookingStatus;
use App\Enums\UserStatus;
use App\Enums\WorkerApprovalStatus;
use App\Enums\WorkerAvailabilityStatus;
use App\Settings\GeneralSettings;
use App\Settings\PricingSettings;
use Carbon\CarbonImmutable;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;

class V2HomeController extends ApiController
{
    public function home(Request $request): JsonResponse
    {
        $user = $request->user();

        $activeBooking = Booking::query()
            ->with(['activeAssignment.worker'])
            ->where('customer_id', $user->id)
            ->whereIn('status', [
                BookingStatus::Pending,
                BookingStatus::Searching,
                BookingStatus::Assigned,
                BookingStatus::Accepted,
                BookingStatus::Arriving,
                BookingStatus::Arrived,
                BookingStatus::InProgress,
            ])
            ->latest('id')
            ->first();

        $upcomingBooking = Booking::query()
            ->where('customer_id', $user->id)
            ->where('status', BookingStatus::Pending)
            ->where('scheduled_start_at', '>', now())
            ->orderBy('scheduled_start_at')
            ->first();

        $activePacks = DB::table('customer_packs')
            ->join('service_packs', 'customer_packs.service_pack_id', '=', 'service_packs.id')
            ->where('customer_packs.customer_id', $user->id)
            ->where('customer_packs.status', 'active')
            ->where('customer_packs.remaining_visits', '>', 0)
            ->where(function ($q): void {
                $q->whereNull('customer_packs.expires_at')->orWhere('customer_packs.expires_at', '>', now());
            })
            ->orderBy('customer_packs.expires_at')
            ->select([
                'customer_packs.id',
                'service_packs.name',
                'service_packs.price',
                'service_packs.original_price',
                'customer_packs.remaining_visits',
                'service_packs.visit_count',
                'customer_packs.expires_at',
            ])
            ->get();

        $primaryPack = $activePacks->first();

        $usedUpPack = DB::table('customer_packs')
            ->where('customer_id', $user->id)
            ->where('remaining_visits', '<=', 0)
            ->latest('id')
            ->first();

        [$latitude, $longitude, $zoneId] = $this->customerLocation($user->id);

        $nearbyWorkersQuery = WorkerProfile::query()
            ->where('approval_status', WorkerApprovalStatus::Approved)
            ->where('availability_status', WorkerAvailabilityStatus::Online)
            ->whereHas('user', fn ($query) => $query->where('status', UserStatus::Active))
            ->when($zoneId !== null, fn ($query) => $query->where('home_zone_id', $zoneId));

        $nearbyWorkersCount = (clone $nearbyWorkersQuery)->count();
        $nearbyWorkersAvatars = (clone $nearbyWorkersQuery)
            ->with('user')
            ->get()
            ->map(fn ($worker) => $worker->user->avatar)
            ->filter()
            ->take(4)
            ->values()
            ->all();

        $activeWorker = $activeBooking?->activeAssignment?->worker;

        $favoriteWorkerIds = DB::table('customer_favorite_workers')
            ->where('customer_id', $user->id)
            ->limit(10)
            ->pluck('worker_id')
            ->all();

        $favoriteWorkers = WorkerProfile::query()
            ->whereIn('id', $favoriteWorkerIds)
            ->with('user')
            ->get()
            ->map(fn ($fav): array => [
                'worker_id' => $fav->id,
                'display_name' => $fav->display_name,
                'photo' => $fav->user->avatar,
                'rating_average' => (float) ($fav->rating_average ?? 0),
                'next_slot_at' => $this->resolveWorkerNextSlotAt((int) $fav->id, $fav->availability_status->value),
            ])
            ->values()
            ->all();

        $starterOffer = ServicePack::query()
            ->where('is_active', true)
            ->orderBy('price')
            ->first(['id', 'name', 'description', 'price', 'visit_count', 'validity_days']);

        $visitsBookedWithPack = (int) $activePacks->sum(
            fn ($pack): int => max(0, (int) $pack->visit_count - (int) $pack->remaining_visits),
        );

        $savedSoFar = round((float) $activePacks->sum(function ($pack): float {
            $totalVisits = max(1, (int) $pack->visit_count);
            $usedVisits = max(0, $totalVisits - (int) $pack->remaining_visits);
            $savingsPerVisit = max(0.0, ((float) ($pack->original_price ?? 0) - (float) ($pack->price ?? 0)) / $totalVisits);

            return $usedVisits * $savingsPerVisit;
        }), 2);

        return $this->success([
            'active_visit' => $activeBooking ? [
                'id' => $activeBooking->id,
                'booking_number' => $activeBooking->booking_number,
                'status' => $activeBooking->status->value,
                'duration_minutes' => $activeBooking->duration_minutes,
                'scheduled_start_at' => $activeBooking->scheduled_start_at?->toIso8601String(),
                'scheduled_end_at' => $activeBooking->scheduled_end_at?->toIso8601String(),
                'ends_at' => $activeBooking->scheduled_end_at?->toIso8601String(),
                'worker' => $activeWorker ? [
                    'id' => $activeWorker->id,
                    'name' => $activeWorker->display_name,
                    'photo' => $activeWorker->user->avatar ?? null,
                    'rating' => (float) ($activeWorker->rating_average ?? 0),
                ] : null,
            ] : null,
            'upcoming_visit' => $upcomingBooking ? [
                'id' => $upcomingBooking->id,
                'booking_number' => $upcomingBooking->booking_number,
                'status' => $upcomingBooking->status->value,
                'scheduled_start_at' => $upcomingBooking->scheduled_start_at?->toIso8601String(),
            ] : null,
            'active_pack' => $primaryPack ? [
                'id' => $primaryPack->id,
                'name' => $primaryPack->name,
                'visits_left' => (int) $primaryPack->remaining_visits,
                'total_visits' => (int) $primaryPack->visit_count,
                'expires_at' => $primaryPack->expires_at !== null
                    ? Carbon::parse((string) $primaryPack->expires_at)->toIso8601String()
                    : null,
            ] : null,
            'pack_visits_left' => (int) $activePacks->sum('remaining_visits'),
            'visits_booked' => $visitsBookedWithPack,
            'saved_so_far' => $savedSoFar,
            'used_up_pack' => $usedUpPack !== null,
            'favorite_workers' => $favoriteWorkers,
            'nearby_workers_count' => $nearbyWorkersCount,
            'nearby_workers_avatars' => $nearbyWorkersAvatars,
            'starter_offer' => $starterOffer ? [
                'id' => $starterOffer->id,
                'name' => $starterOffer->name,
                'description' => $starterOffer->description,
                'price' => (float) $starterOffer->price,
                'visit_count' => (int) $starterOffer->visit_count,
                'validity_days' => (int) $starterOffer->validity_days,
                'ends_at' => null,
            ] : null,
            'help_now_eta_minutes' => $this->nearestWorkerEtaMinutes($latitude, $longitude, $zoneId),
        ]);
    }

    public function instantQuote(Request $request, ResolveServiceZoneAction $resolveZone): JsonResponse
    {
        $validated = $request->validate([
            'zone_id' => ['nullable', 'integer', 'exists:service_zones,id'],
            'latitude' => ['nullable', 'numeric', 'between:-90,90', 'required_with:longitude'],
            'longitude' => ['nullable', 'numeric', 'between:-180,180', 'required_with:latitude'],
        ]);

        $pricingSettings = app(PricingSettings::class);
        $lengths = $pricingSettings->allowed_durations ?: [60, 90, 120, 180];
        $hourlyRate = (float) ($pricingSettings->base_hourly_rate ?: 199);
        $currency = app(GeneralSettings::class)->default_currency ?: 'INR';
        $now = now();

        [$addressLat, $addressLng, $addressZoneId] = $this->customerLocation($request->user()?->id);
        $latitude = isset($validated['latitude']) ? (float) $validated['latitude'] : $addressLat;
        $longitude = isset($validated['longitude']) ? (float) $validated['longitude'] : $addressLng;

        $zone = null;
        if (! empty($validated['zone_id'])) {
            $zone = ServiceZone::query()->with('operatingHours')->find((int) $validated['zone_id']);
        } elseif ($latitude !== null && $longitude !== null) {
            $resolved = $resolveZone->execute($latitude, $longitude);
            $zone = $resolved['zone'];
        } elseif ($addressZoneId !== null) {
            $zone = ServiceZone::query()->with('operatingHours')->find($addressZoneId);
        }

        $isOpen = $zone === null || $resolveZone->isZoneOpenAt($zone, $now);
        $closesAt = $zone !== null ? $this->zoneClosesAtToday($zone, $now) : null;
        $etaMinutes = $this->nearestWorkerEtaMinutes($latitude, $longitude, $zone?->id);

        $activePackDurations = [];
        if ($request->user() !== null) {
            $activePackDurations = DB::table('customer_packs')
                ->join('service_packs', 'customer_packs.service_pack_id', '=', 'service_packs.id')
                ->where('customer_packs.customer_id', $request->user()->id)
                ->where('customer_packs.status', 'active')
                ->where('customer_packs.remaining_visits', '>', 0)
                ->where(function ($q): void {
                    $q->whereNull('customer_packs.expires_at')->orWhere('customer_packs.expires_at', '>', now());
                })
                ->pluck('service_packs.duration_minutes')
                ->map(fn ($value): int => (int) $value)
                ->all();
        }

        $platformFeeType = (string) ($pricingSettings->platform_fee_type ?? 'fixed_fee');
        $platformFeeAmount = (float) ($pricingSettings->platform_fee_amount ?? 0);
        $taxRate = (float) ($pricingSettings->default_tax_rate ?? 0);

        $options = array_map(function (int $minutes) use ($hourlyRate, $platformFeeType, $platformFeeAmount, $taxRate, $currency, $isOpen, $closesAt, $now, $etaMinutes, $activePackDurations): array {
            $available = $isOpen && ($closesAt === null || $now->copy()->addMinutes($minutes)->lessThanOrEqualTo($closesAt));
            $coveredByPack = in_array($minutes, $activePackDurations, true);
            $subtotal = round(($minutes / 60) * $hourlyRate, 2);
            $platformFee = $platformFeeType === 'percentage'
                ? round($subtotal * ($platformFeeAmount / 100), 2)
                : round($platformFeeAmount, 2);
            $taxable = max(0.0, $subtotal + $platformFee);
            $taxAmount = $taxRate > 0 ? round($taxable * ($taxRate / 100), 2) : 0.0;
            $total = round($taxable + $taxAmount, 2);

            return [
                'duration_minutes' => $minutes,
                'eta_minutes' => $available ? $etaMinutes : null,
                'price' => $coveredByPack ? 0.0 : $total,
                'subtotal' => $coveredByPack ? 0.0 : $subtotal,
                'platform_fee' => $coveredByPack ? 0.0 : $platformFee,
                'tax_amount' => $coveredByPack ? 0.0 : $taxAmount,
                'currency' => $currency,
                'available' => $available,
                'unavailable_reason' => $available ? null : 'closing_time',
                'covered_by_pack' => $coveredByPack,
            ];
        }, $lengths);

        $localNow = $zone !== null ? $now->copy()->setTimezone($zone->timezone) : $now;
        $lunchCapNote = ((int) $localNow->format('H') === 12 && (int) $localNow->format('i') >= 30)
            ? 'Break starts at 1:30 PM; visits are capped accordingly.'
            : null;

        return $this->success([
            'eta_minutes' => $isOpen ? $etaMinutes : null,
            'lunch_cap_note' => $lunchCapNote,
            'options' => $options,
        ]);
    }

    /**
     * @return array{0: float|null, 1: float|null, 2: int|null}
     */
    private function customerLocation(?int $userId): array
    {
        if ($userId === null) {
            return [null, null, null];
        }

        $address = UserAddress::query()
            ->where('user_id', $userId)
            ->orderByDesc('is_default')
            ->latest('id')
            ->first();

        if ($address === null) {
            return [null, null, null];
        }

        return [
            $address->latitude !== null ? (float) $address->latitude : null,
            $address->longitude !== null ? (float) $address->longitude : null,
            $address->zone_id !== null ? (int) $address->zone_id : null,
        ];
    }

    private function nearestWorkerEtaMinutes(?float $latitude, ?float $longitude, ?int $zoneId): ?int
    {
        if ($latitude === null || $longitude === null) {
            return null;
        }

        $workers = WorkerProfile::query()
            ->where('approval_status', WorkerApprovalStatus::Approved)
            ->where('availability_status', WorkerAvailabilityStatus::Online)
            ->whereNotNull('current_latitude')
            ->whereNotNull('current_longitude')
            ->whereHas('user', fn ($query) => $query->where('status', UserStatus::Active))
            ->when($zoneId !== null, fn ($query) => $query->where('home_zone_id', $zoneId))
            ->get(['id', 'current_latitude', 'current_longitude']);

        $nearestKm = null;
        foreach ($workers as $worker) {
            $distanceKm = haversine_distance_meters(
                $latitude,
                $longitude,
                (float) $worker->current_latitude,
                (float) $worker->current_longitude,
            ) / 1000.0;
            $nearestKm = $nearestKm === null ? $distanceKm : min($nearestKm, $distanceKm);
        }

        if ($nearestKm === null) {
            return null;
        }

        // Estimate at 30 km/h travel speed, with a 5-minute floor.
        return max(5, (int) ceil($nearestKm / 30.0 * 60));
    }

    private function zoneClosesAtToday(ServiceZone $zone, CarbonImmutable $now): ?Carbon
    {
        if ($zone->operatingHours->isEmpty()) {
            return null;
        }

        $local = $now->copy()->setTimezone($zone->timezone);
        $schedule = $zone->operatingHours->firstWhere('weekday', $local->dayOfWeekIso);
        if ($schedule === null || $schedule->is_closed) {
            return null;
        }

        return Carbon::parse($local->toDateString().' '.$schedule->closes_at, $zone->timezone);
    }

    public function starterPack(Request $request): JsonResponse
    {
        $pack = ServicePack::query()
            ->where('is_active', true)
            ->orderBy('price')
            ->first(['id', 'name', 'description', 'price', 'visit_count', 'validity_days']);

        return $this->success([
            'eligible' => $pack !== null,
            'pack' => $pack !== null ? [
                'id' => $pack->id,
                'name' => $pack->name,
                'description' => $pack->description,
                'price' => $pack->price,
                'visit_count' => $pack->visit_count,
                'validity_days' => $pack->validity_days,
            ] : null,
        ]);
    }

    public function favoriteWorkersNextSlots(Request $request): JsonResponse
    {
        $favorites = DB::table('customer_favorite_workers as cfw')
            ->join('worker_profiles as wp', 'wp.id', '=', 'cfw.worker_id')
            ->where('cfw.customer_id', $request->user()->id)
            ->limit(10)
            ->get(['cfw.worker_id', 'wp.display_name', 'wp.rating_average', 'wp.availability_status'])
            ->map(fn ($fav): array => [
                'worker_id' => $fav->worker_id,
                'display_name' => $fav->display_name,
                'rating_average' => (float) ($fav->rating_average ?? 0),
                'next_slot_at' => $this->resolveWorkerNextSlotAt((int) $fav->worker_id, (string) ($fav->availability_status ?? '')),
            ])
            ->values()
            ->all();

        return $this->success(['workers' => $favorites]);
    }

    private function resolveWorkerNextSlotAt(int $workerId, string $availabilityStatus): ?string
    {
        if ($availabilityStatus !== WorkerAvailabilityStatus::Online->value) {
            return null;
        }

        $activeBooking = Booking::query()
            ->whereHas('activeAssignment', fn ($q) => $q->where('worker_id', $workerId))
            ->whereIn('status', [
                BookingStatus::Assigned,
                BookingStatus::Accepted,
                BookingStatus::Arriving,
                BookingStatus::Arrived,
                BookingStatus::InProgress,
            ])
            ->where('scheduled_end_at', '>', now())
            ->orderByDesc('scheduled_end_at')
            ->first(['scheduled_end_at']);

        if ($activeBooking?->scheduled_end_at !== null) {
            return $activeBooking->scheduled_end_at->copy()->addMinutes(15)->toIso8601String();
        }

        return now()->addMinutes(15)->toIso8601String();
    }

    public function updateHomeProfile(Request $request, UserAddress $address): JsonResponse
    {
        if ($address->user_id !== $request->user()->id) {
            abort(403);
        }

        $validated = $request->validate([
            'home_size' => ['nullable', 'string', 'in:1rk,1bhk,2bhk,3bhk,4bhk_plus,villa'],
            'rooms' => ['nullable', 'integer', 'min:1', 'max:20'],
            'people' => ['nullable', 'integer', 'min:1', 'max:20'],
            'bathrooms' => ['nullable', 'integer', 'min:0', 'max:10'],
            'balconies' => ['nullable', 'integer', 'min:0', 'max:10'],
            'pets' => ['nullable', 'boolean'],
            'notes' => ['nullable', 'string', 'max:500'],
        ]);

        $address->forceFill(['home_profile' => $validated])->save();

        return $this->success([
            'address_id' => $address->id,
            'home_profile' => $address->home_profile,
        ]);
    }
}
