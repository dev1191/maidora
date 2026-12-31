<?php

namespace App\Domain\Dispatch\Actions;

use App\Domain\Booking\Actions\TransitionBookingStatusAction;
use App\Domain\Booking\Models\Booking;
use App\Domain\Dispatch\Events\WorkerAssigned;
use App\Domain\Dispatch\Models\BookingAssignment;
use App\Domain\ServiceExecution\Models\ServiceExecution;
use App\Domain\Worker\Models\WorkerProfile;
use App\Enums\BookingAssignmentStatus;
use App\Enums\BookingStatus;
use App\Enums\BookingType;
use App\Enums\WorkerAvailabilityStatus;
use App\Events\DispatchUpdated;
use Illuminate\Auth\Access\AuthorizationException;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class AcceptWorkerOfferAction
{
    public function __construct(
        private readonly TransitionBookingStatusAction $transitionBookingStatus,
    ) {}

    public function execute(BookingAssignment $assignment, WorkerProfile $worker): Booking
    {
        if ($assignment->worker_id !== $worker->id) {
            throw new AuthorizationException('This offer does not belong to the authenticated worker.');
        }

        /** @var array{outcome: string, booking?: Booking, assignment?: BookingAssignment} $result */
        $result = Cache::lock("dispatch:booking:{$assignment->booking_id}", 10)
            ->block(5, function () use ($assignment, $worker): array {
                return DB::transaction(function () use ($assignment, $worker): array {
                    /** @var BookingAssignment|null $lockedAssignment */
                    $lockedAssignment = BookingAssignment::query()
                        ->whereKey($assignment->id)
                        ->lockForUpdate()
                        ->first();

                    if ($lockedAssignment === null || $lockedAssignment->status !== BookingAssignmentStatus::Offered) {
                        return ['outcome' => 'not_offered'];
                    }

                    if ($lockedAssignment->isOfferExpired()) {
                        $lockedAssignment->update([
                            'status' => BookingAssignmentStatus::Expired,
                            'responded_at' => now(),
                        ]);

                        return ['outcome' => 'expired'];
                    }

                    /** @var Booking|null $lockedBooking */
                    $lockedBooking = Booking::query()
                        ->whereKey($lockedAssignment->booking_id)
                        ->lockForUpdate()
                        ->first();

                    if ($lockedBooking === null || $lockedBooking->status !== BookingStatus::Searching) {
                        return ['outcome' => 'booking_unavailable'];
                    }

                    /** @var WorkerProfile|null $lockedWorker */
                    $lockedWorker = WorkerProfile::query()
                        ->whereKey($worker->id)
                        ->lockForUpdate()
                        ->first();

                    if ($lockedWorker === null) {
                        return ['outcome' => 'worker_unavailable'];
                    }

                    $hasConflict = $this->workerHasConflict($lockedWorker, $lockedBooking);
                    if ($hasConflict) {
                        return ['outcome' => 'worker_busy'];
                    }

                    $now = now();
                    $lockedAssignment->update([
                        'status' => BookingAssignmentStatus::Accepted,
                        'responded_at' => $now,
                        'assigned_at' => $now,
                    ]);

                    BookingAssignment::query()
                        ->where('booking_id', $lockedBooking->id)
                        ->where('id', '!=', $lockedAssignment->id)
                        ->where('status', BookingAssignmentStatus::Offered)
                        ->update([
                            'status' => BookingAssignmentStatus::Cancelled,
                            'responded_at' => $now,
                        ]);

                    $assignedBooking = $this->transitionBookingStatus->execute(
                        booking: $lockedBooking,
                        toStatus: BookingStatus::Assigned,
                        actorType: 'worker',
                        actorId: $lockedWorker->user_id,
                        reasonCode: 'offer_accepted',
                        metadata: ['assignment_id' => $lockedAssignment->id, 'worker_id' => $lockedWorker->id],
                    );

                    $acceptedBooking = $this->transitionBookingStatus->execute(
                        booking: $assignedBooking,
                        toStatus: BookingStatus::Accepted,
                        actorType: 'worker',
                        actorId: $lockedWorker->user_id,
                        reasonCode: 'worker_confirmed',
                        metadata: ['assignment_id' => $lockedAssignment->id, 'worker_id' => $lockedWorker->id],
                    );

                    if ($acceptedBooking->booking_type === BookingType::Instant) {
                        $lockedWorker->update([
                            'availability_status' => WorkerAvailabilityStatus::Busy,
                        ]);
                    }

                    ServiceExecution::query()->firstOrCreate(
                        ['booking_id' => $acceptedBooking->id],
                        ['worker_id' => $lockedWorker->id],
                    );

                    return [
                        'outcome' => 'accepted',
                        'booking' => $acceptedBooking->fresh(['activeAssignment.worker', 'execution']),
                        'assignment' => $lockedAssignment->fresh(),
                    ];
                });
            });

        if ($result['outcome'] === 'expired') {
            throw ValidationException::withMessages([
                'offer' => ['This dispatch offer has expired.'],
            ]);
        }

        if ($result['outcome'] === 'not_offered') {
            throw ValidationException::withMessages([
                'offer' => ['This dispatch offer is no longer available.'],
            ]);
        }

        if ($result['outcome'] === 'booking_unavailable') {
            throw ValidationException::withMessages([
                'booking' => ['This booking is no longer searching for a worker.'],
            ]);
        }

        if (
            $result['outcome'] === 'worker_busy'
            || $result['outcome'] === 'worker_unavailable'
            || ! isset($result['booking'], $result['assignment'])
        ) {
            throw ValidationException::withMessages([
                'worker' => ['You already have a conflicting booking or shift block for this time window.'],
            ]);
        }

        $acceptedBooking = $result['booking'];
        $acceptedAssignment = $result['assignment'];

        WorkerAssigned::dispatch($acceptedBooking, $acceptedAssignment);

        try {
            DispatchUpdated::dispatch($acceptedBooking->id, $acceptedBooking->status->value);
        } catch (\Throwable) {
        }

        return $acceptedBooking;
    }

    private function workerHasConflict(WorkerProfile $worker, Booking $booking): bool
    {
        $windowStart = $booking->scheduled_start_at ?? now();
        $windowEnd = $booking->scheduled_end_at ?? now()->addMinutes((int) $booking->duration_minutes);

        $hasOverlappingAssignment = BookingAssignment::query()
            ->where('worker_id', $worker->id)
            ->where('booking_id', '!=', $booking->id)
            ->whereIn('status', [
                BookingAssignmentStatus::Accepted->value,
                BookingAssignmentStatus::Assigned->value,
            ])
            ->whereHas('booking', function ($query) use ($windowStart, $windowEnd): void {
                $query
                    ->whereNotIn('status', [
                        BookingStatus::Cancelled->value,
                        BookingStatus::Failed->value,
                        BookingStatus::Completed->value,
                    ])
                    ->where('scheduled_start_at', '<', $windowEnd)
                    ->where('scheduled_end_at', '>', $windowStart);
            })
            ->exists();

        if ($hasOverlappingAssignment) {
            return true;
        }

        return $worker->shiftBlocks()
            ->where('start_at', '<', $windowEnd)
            ->where('end_at', '>', $windowStart)
            ->exists();
    }
}
