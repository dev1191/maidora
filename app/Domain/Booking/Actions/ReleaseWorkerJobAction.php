<?php

namespace App\Domain\Booking\Actions;

use App\Domain\Booking\Models\Booking;
use App\Domain\Worker\Models\WorkerProfile;
use App\Enums\BookingStatus;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class ReleaseWorkerJobAction
{
    /**
     * @param  array<string, mixed>  $metadata
     */
    public function execute(
        Booking $booking,
        WorkerProfile $worker,
        string $reason,
        ?array $metadata = null,
    ): Booking {
        $booking->lockForUpdate();

        if ($booking->status !== BookingStatus::Accepted) {
            throw ValidationException::withMessages([
                'booking' => ['This job cannot be released. It must be in accepted status.'],
            ]);
        }

        $assignment = $booking->activeAssignment;
        if ($assignment === null || $assignment->worker_id !== $worker->id) {
            throw ValidationException::withMessages([
                'booking' => ['You are not the assigned worker for this booking.'],
            ]);
        }

        return DB::transaction(function () use (
            $booking,
            $worker,
            $reason,
            $metadata,
        ): Booking {
            $metadata = array_merge($metadata ?? [], [
                'released_by_worker' => true,
                'worker_id' => $worker->id,
                'release_reason' => $reason,
            ]);

            $cancelled = app(CancelBookingAction::class)->execute(
                booking: $booking,
                actor: $worker->user,
                actorType: 'worker',
                reasonCode: 'worker_release',
                note: $reason.'|metadata:'.json_encode($metadata),
            );

            return $cancelled;
        });
    }
}
