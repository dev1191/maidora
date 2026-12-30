<?php

namespace App\Domain\Dispatch\Actions;

use App\Domain\Booking\Models\Booking;
use App\Domain\Dispatch\Models\BookingAssignment;
use App\Domain\Dispatch\Services\WorkerLocationStore;
use App\Domain\Worker\Models\WorkerProfile;
use App\Enums\BookingAssignmentStatus;
use App\Enums\BookingStatus;
use App\Enums\BookingType;
use App\Enums\UserStatus;
use App\Enums\WorkerApprovalStatus;
use App\Enums\WorkerAvailabilityStatus;
use App\Enums\WorkerServiceEligibilityStatus;
use App\Settings\WorkerSettings;
use Illuminate\Support\Collection;

class FindEligibleWorkersAction
{
    public function __construct(
        private readonly WorkerLocationStore $locationStore,
    ) {}

    /**
     * @return Collection<int, array{worker: WorkerProfile, distance_meters: int}>
     */
    public function execute(Booking $booking, float $radiusKm = 6.0, bool $excludePreviouslyDeclined = true): Collection
    {
        $booking->loadMissing('items');

        $serviceIds = $booking->items
            ->whereNotNull('package_id')
            ->pluck('service_id')
            ->unique()
            ->values()
            ->all();
        $bookingLat = (float) ($booking->address_snapshot['latitude'] ?? 0);
        $bookingLng = (float) ($booking->address_snapshot['longitude'] ?? 0);

        $nearbyMap = ($bookingLat !== 0.0 || $bookingLng !== 0.0)
            ? $this->locationStore->searchNearby($bookingLat, $bookingLng, $radiusKm)
            : null;

        $excludedWorkerIds = [];

        if ($excludePreviouslyDeclined) {
            $excludedWorkerIds = BookingAssignment::query()
                ->where('booking_id', $booking->id)
                ->whereIn('status', [
                    BookingAssignmentStatus::Rejected->value,
                    BookingAssignmentStatus::Expired->value,
                    BookingAssignmentStatus::Offered->value,
                ])
                ->pluck('worker_id')
                ->all();
        }

        $freshnessSeconds = app(WorkerSettings::class)->location_freshness_seconds;

        $query = WorkerProfile::query()
            ->where('approval_status', WorkerApprovalStatus::Approved)
            ->whereHas('user', fn ($q) => $q->where('status', UserStatus::Active))
            ->when($excludedWorkerIds !== [], fn ($q) => $q->whereNotIn('id', $excludedWorkerIds))
            ->when(! empty($nearbyMap), fn ($q) => $q->whereIn('id', array_keys($nearbyMap)))
            ->when(empty($nearbyMap) && ($bookingLat !== 0.0 || $bookingLng !== 0.0), function ($q) use ($bookingLat, $bookingLng, $radiusKm): void {
                $latDelta = $radiusKm / 111.0;
                $lngDelta = $radiusKm / (111.0 * max(0.1, cos(deg2rad($bookingLat))));
                $q->whereBetween('current_latitude', [$bookingLat - $latDelta, $bookingLat + $latDelta])
                    ->whereBetween('current_longitude', [$bookingLng - $lngDelta, $bookingLng + $lngDelta]);
            })
            ->limit(200);

        if ($booking->booking_type === BookingType::Instant) {
            $query->where('availability_status', WorkerAvailabilityStatus::Online)
                ->whereNotNull('location_updated_at')
                ->where('location_updated_at', '>=', now()->subSeconds($freshnessSeconds));
        } else {
            $query->where('home_zone_id', $booking->zone_id);
        }

        foreach ($serviceIds as $serviceId) {
            $query->whereHas('workerServices', function ($q) use ($serviceId): void {
                $q->where('service_id', $serviceId)
                    ->where('eligibility_status', WorkerServiceEligibilityStatus::Approved);
            });
        }

        $windowStart = $booking->scheduled_start_at ?? now();
        $windowEnd = $booking->scheduled_end_at ?? now()->addMinutes($booking->duration_minutes);

        // Exclude workers on leave/break during the booking window.
        $query->whereDoesntHave('shiftBlocks', function ($q) use ($windowStart, $windowEnd): void {
            $q->where('start_at', '<', $windowEnd)
                ->where('end_at', '>', $windowStart);
        });

        // Exclude workers with active or overlapping assignments.
        $query->whereDoesntHave('assignments', function ($q) use ($booking, $windowStart, $windowEnd): void {
            $q->whereIn('status', [
                BookingAssignmentStatus::Offered->value,
                BookingAssignmentStatus::Accepted->value,
                BookingAssignmentStatus::Assigned->value,
            ])->whereHas('booking', function ($b) use ($booking, $windowStart, $windowEnd): void {
                $b->whereNotIn('status', [
                    BookingStatus::Completed->value,
                    BookingStatus::Cancelled->value,
                    BookingStatus::Failed->value,
                ]);

                if ($booking->booking_type === BookingType::Scheduled) {
                    $b->where(function ($time) use ($windowStart, $windowEnd): void {
                        $time->whereNull('scheduled_start_at')
                            ->orWhere(function ($overlap) use ($windowStart, $windowEnd): void {
                                $overlap->where('scheduled_start_at', '<', $windowEnd)
                                    ->where('scheduled_end_at', '>', $windowStart);
                            });
                    });
                }
            });
        });

        $candidates = $query->withCount([
            'assignments as recent_assigned_count' => fn ($q) => $q->where('assigned_at', '>=', now()->subDay()),
        ])->get();

        return $candidates
            ->map(function (WorkerProfile $worker) use ($nearbyMap, $bookingLat, $bookingLng): array {
                if ($nearbyMap !== null && isset($nearbyMap[$worker->id])) {
                    $distanceMeters = $nearbyMap[$worker->id];
                } elseif ($worker->current_latitude !== null && $worker->current_longitude !== null) {
                    $distanceMeters = haversine_distance_meters(
                        $bookingLat,
                        $bookingLng,
                        (float) $worker->current_latitude,
                        (float) $worker->current_longitude,
                    );
                } else {
                    $distanceMeters = 0;
                }

                return [
                    'worker' => $worker,
                    'distance_meters' => $distanceMeters,
                ];
            })
            ->filter(fn (array $item): bool => $item['distance_meters'] <= (int) round($radiusKm * 1000))
            ->values();
    }
}
