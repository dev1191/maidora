<?php

namespace App\Domain\Dispatch\Jobs;

use App\Domain\Booking\Models\Booking;
use App\Domain\Dispatch\Actions\ExpireWorkerOfferAction;
use App\Domain\Dispatch\Models\BookingAssignment;
use App\Enums\BookingAssignmentStatus;
use App\Enums\BookingStatus;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;

class ExpireOfferJob implements ShouldQueue
{
    use Queueable;

    public int $tries = 3;

    public function __construct(
        public readonly int $assignmentId,
    ) {}

    public function handle(ExpireWorkerOfferAction $expireWorkerOffer): void
    {
        /** @var BookingAssignment|null $assignment */
        $assignment = BookingAssignment::query()->find($this->assignmentId);
        if ($assignment === null || $assignment->status !== BookingAssignmentStatus::Offered) {
            return;
        }

        if (! $assignment->isOfferExpired()) {
            return;
        }

        $expired = $expireWorkerOffer->execute($assignment);
        if (! $expired) {
            return;
        }

        /** @var Booking|null $booking */
        $booking = Booking::query()->find($assignment->booking_id);
        if ($booking !== null && $booking->status === BookingStatus::Searching) {
            DispatchBookingJob::dispatch($booking->id, max(1, $assignment->offer_round))->onQueue('dispatch');
        }
    }
}
