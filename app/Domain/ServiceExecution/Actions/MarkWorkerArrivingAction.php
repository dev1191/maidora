<?php

namespace App\Domain\ServiceExecution\Actions;

use App\Domain\Booking\Actions\TransitionBookingStatusAction;
use App\Domain\Booking\Models\Booking;
use App\Domain\ServiceExecution\Services\ExecutionGuard;
use App\Domain\Worker\Models\WorkerProfile;
use App\Enums\BookingAssignmentStatus;
use App\Enums\BookingStatus;
use App\Enums\WorkerAvailabilityStatus;
use Illuminate\Support\Facades\DB;

class MarkWorkerArrivingAction
{
    public function __construct(
        private readonly ExecutionGuard $guard,
        private readonly TransitionBookingStatusAction $transitionBookingStatus,
    ) {}

    public function execute(Booking $booking, WorkerProfile $worker): Booking
    {
        $assignment = $this->guard->requireActiveAssignment($booking, $worker);

        return DB::transaction(function () use ($booking, $worker, $assignment): Booking {
            if ($booking->status === BookingStatus::Assigned) {
                $assignment->update([
                    'status' => BookingAssignmentStatus::Accepted,
                    'responded_at' => $assignment->responded_at ?? now(),
                ]);

                $booking = $this->transitionBookingStatus->execute(
                    booking: $booking,
                    toStatus: BookingStatus::Accepted,
                    actorType: 'worker',
                    actorId: $worker->user_id,
                    reasonCode: 'worker_confirmed',
                );
            }

            $updated = $this->transitionBookingStatus->execute(
                booking: $booking,
                toStatus: BookingStatus::Arriving,
                actorType: 'worker',
                actorId: $worker->user_id,
                reasonCode: 'worker_arriving',
            );

            $worker->update([
                'availability_status' => WorkerAvailabilityStatus::Busy,
            ]);

            $this->guard->ensureExecution($updated, $worker);

            return $updated->fresh(['activeAssignment.worker', 'execution']);
        });
    }
}
