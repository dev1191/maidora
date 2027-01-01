<?php

namespace App\Domain\Dispatch\Actions;

use App\Domain\Booking\Actions\TransitionBookingStatusAction;
use App\Domain\Booking\Models\Booking;
use App\Domain\Dispatch\Jobs\DispatchBookingJob;
use App\Domain\Dispatch\Models\BookingAssignment;
use App\Enums\BookingAssignmentStatus;
use App\Enums\BookingStatus;
use App\Events\DispatchUpdated;
use Illuminate\Validation\ValidationException;

class StartDispatchAction
{
    public function __construct(
        private readonly TransitionBookingStatusAction $transitionBookingStatus,
    ) {}

    public function execute(
        Booking $booking,
        string $actorType = 'system',
        ?int $actorId = null,
    ): Booking {
        if (in_array($booking->status, [BookingStatus::Pending, BookingStatus::Failed], true)) {
            $isRetry = $booking->status === BookingStatus::Failed;

            if ($isRetry) {
                BookingAssignment::query()
                    ->where('booking_id', $booking->id)
                    ->where('status', BookingAssignmentStatus::Expired->value)
                    ->update(['status' => BookingAssignmentStatus::Cancelled->value]);
            }

            $booking = $this->transitionBookingStatus->execute(
                booking: $booking,
                toStatus: BookingStatus::Searching,
                actorType: $actorType,
                actorId: $actorId,
                reasonCode: $isRetry ? 'dispatch_retried' : 'dispatch_started',
            );
        } elseif ($booking->status !== BookingStatus::Searching) {
            throw ValidationException::withMessages([
                'booking' => ['Booking can only enter dispatch when pending, searching, or failed.'],
            ]);
        }

        DispatchBookingJob::dispatch($booking->id, 1)->onQueue('dispatch');

        try {
            DispatchUpdated::dispatch($booking->id, $booking->status->value);
        } catch (\Throwable) {
        }

        return $booking;
    }
}
