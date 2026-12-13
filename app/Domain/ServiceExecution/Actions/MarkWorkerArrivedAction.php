<?php

namespace App\Domain\ServiceExecution\Actions;

use App\Domain\Booking\Actions\TransitionBookingStatusAction;
use App\Domain\Booking\Models\Booking;
use App\Domain\ServiceExecution\Services\BookingVerificationService;
use App\Domain\ServiceExecution\Services\ExecutionGuard;
use App\Domain\Worker\Models\WorkerProfile;
use App\Enums\BookingStatus;
use Illuminate\Support\Facades\DB;

class MarkWorkerArrivedAction
{
    public function __construct(
        private readonly ExecutionGuard $guard,
        private readonly TransitionBookingStatusAction $transitionBookingStatus,
        private readonly BookingVerificationService $verification,
    ) {}

    public function execute(
        Booking $booking,
        WorkerProfile $worker,
        string $verificationMethod = 'gps',
    ): Booking {
        $this->guard->requireActiveAssignment($booking, $worker);

        return DB::transaction(function () use ($booking, $worker, $verificationMethod): Booking {
            $updated = $this->transitionBookingStatus->execute(
                booking: $booking,
                toStatus: BookingStatus::Arrived,
                actorType: 'worker',
                actorId: $worker->user_id,
                reasonCode: 'worker_arrived',
            );

            $execution = $this->guard->ensureExecution($updated, $worker);
            $execution->update([
                'arrival_at' => now(),
                'arrival_verification_method' => $verificationMethod,
            ]);

            $this->verification->issueStartCode($updated);

            return $updated->fresh(['activeAssignment.worker', 'execution']);
        });
    }
}
