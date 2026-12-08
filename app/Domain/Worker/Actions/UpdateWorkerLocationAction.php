<?php

namespace App\Domain\Worker\Actions;

use App\Domain\Booking\Models\Booking;
use App\Domain\Dispatch\Services\WorkerLocationStore;
use App\Domain\ServiceExecution\Events\WorkerLocationUpdated;
use App\Domain\Worker\Models\WorkerProfile;
use App\Enums\BookingAssignmentStatus;
use App\Enums\BookingStatus;
use Illuminate\Support\Facades\Cache;

class UpdateWorkerLocationAction
{
    public function __construct(
        private readonly WorkerLocationStore $locationStore,
    ) {}

    public function execute(
        WorkerProfile $worker,
        float $latitude,
        float $longitude,
        ?int $accuracyMeters = null,
    ): WorkerProfile {
        $this->locationStore->updateLocation($worker, $latitude, $longitude);

        if (! Cache::add("worker:loc_persist:{$worker->id}", 1, 15)) {
            return $worker;
        }

        $worker->update([
            'current_latitude' => number_format($latitude, 7, '.', ''),
            'current_longitude' => number_format($longitude, 7, '.', ''),
            'location_accuracy_m' => $accuracyMeters,
            'location_updated_at' => now(),
        ]);

        $activeBookingIds = Booking::query()
            ->whereIn('status', [
                BookingStatus::Accepted->value,
                BookingStatus::Arriving->value,
                BookingStatus::Arrived->value,
                BookingStatus::InProgress->value,
            ])
            ->whereHas('assignments', function ($query) use ($worker): void {
                $query
                    ->where('worker_id', $worker->id)
                    ->whereIn('status', [
                        BookingAssignmentStatus::Accepted->value,
                        BookingAssignmentStatus::Assigned->value,
                    ]);
            })
            ->pluck('id');

        foreach ($activeBookingIds as $bookingId) {
            WorkerLocationUpdated::dispatch(
                (int) $bookingId,
                $worker->id,
                $latitude,
                $longitude,
                $accuracyMeters,
            );
        }

        return $worker->fresh();
    }
}
