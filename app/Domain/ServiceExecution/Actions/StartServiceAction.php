<?php

namespace App\Domain\ServiceExecution\Actions;

use App\Domain\Booking\Actions\TransitionBookingStatusAction;
use App\Domain\Booking\Models\Booking;
use App\Domain\ServiceExecution\Services\ExecutionGuard;
use App\Domain\Worker\Models\WorkerProfile;
use App\Enums\BookingStatus;
use Illuminate\Support\Facades\DB;

class StartServiceAction
{
    public function __construct(
        private readonly ExecutionGuard $guard,
        private readonly TransitionBookingStatusAction $transitionBookingStatus,
    ) {}

    public function execute(
        Booking $booking,
        WorkerProfile $worker,
        bool $pinVerified = false,
    ): Booking {
        $this->guard->requireActiveAssignment($booking, $worker);

        return DB::transaction(function () use ($booking, $worker, $pinVerified): Booking {
            $updated = $this->transitionBookingStatus->execute(
                booking: $booking,
                toStatus: BookingStatus::InProgress,
                actorType: 'worker',
                actorId: $worker->user_id,
                reasonCode: 'service_started',
            );

            $execution = $this->guard->ensureExecution($updated, $worker);
            $execution->update([
                'start_at' => now(),
                'customer_pin_verified_at' => $pinVerified ? now() : $execution->customer_pin_verified_at,
            ]);

            return $updated->fresh(['activeAssignment.worker', 'execution']);
        });
    }
}
