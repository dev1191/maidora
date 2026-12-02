<?php

namespace App\Domain\Booking\Actions;

use App\Domain\Booking\Models\Booking;
use App\Domain\Booking\Models\BookingStatusHistory;
use App\Domain\Booking\States\BookingStateMachine;
use App\Enums\BookingStatus;
use Illuminate\Support\Facades\DB;

class TransitionBookingStatusAction
{
    /**
     * @param  array<string, mixed>|null  $metadata
     */
    public function execute(
        Booking $booking,
        BookingStatus $toStatus,
        string $actorType,
        ?int $actorId = null,
        ?string $reasonCode = null,
        ?array $metadata = null,
    ): Booking {
        return DB::transaction(function () use (
            $booking,
            $toStatus,
            $actorType,
            $actorId,
            $reasonCode,
            $metadata,
        ): Booking {
            /** @var Booking $locked */
            $locked = Booking::query()->where('id', $booking->id)->lockForUpdate()->firstOrFail();

            BookingStateMachine::assertCanTransition($locked->status, $toStatus);

            $fromStatus = $locked->status;

            $locked->update([
                'status' => $toStatus,
                'version' => $locked->version + 1,
            ]);

            BookingStatusHistory::query()->create([
                'booking_id' => $locked->id,
                'from_status' => $fromStatus,
                'to_status' => $toStatus,
                'actor_type' => $actorType,
                'actor_id' => $actorId,
                'reason_code' => $reasonCode,
                'metadata' => $metadata,
                'created_at' => now(),
            ]);

            return $locked->refresh();
        });
    }
}
