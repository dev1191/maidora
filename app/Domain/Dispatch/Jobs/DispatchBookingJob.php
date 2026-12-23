<?php

namespace App\Domain\Dispatch\Jobs;

use App\Domain\Booking\Actions\TransitionBookingStatusAction;
use App\Domain\Booking\Models\Booking;
use App\Domain\Dispatch\Actions\CreateWorkerOfferAction;
use App\Domain\Dispatch\Actions\FindEligibleWorkersAction;
use App\Domain\Dispatch\Actions\RankCandidatesAction;
use App\Domain\Dispatch\Models\BookingAssignment;
use App\Domain\Worker\Models\WorkerProfile;
use App\Enums\BookingAssignmentStatus;
use App\Enums\BookingStatus;
use App\Events\DispatchUpdated;
use App\Models\User;
use App\Notifications\DispatchFailedAdminNotification;
use App\Settings\BookingSettings;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
use Illuminate\Support\Facades\Notification;

class DispatchBookingJob implements ShouldQueue
{
    use Queueable;

    public int $tries = 3;

    public function __construct(
        public readonly int $bookingId,
        public readonly int $round = 1,
    ) {}

    public function handle(
        FindEligibleWorkersAction $findEligibleWorkers,
        RankCandidatesAction $rankCandidates,
        CreateWorkerOfferAction $createWorkerOffer,
        TransitionBookingStatusAction $transitionBookingStatus,
    ): void {
        /** @var Booking|null $booking */
        $booking = Booking::query()->find($this->bookingId);
        if ($booking === null || $booking->status !== BookingStatus::Searching) {
            return;
        }

        $hasActiveOffer = BookingAssignment::query()
            ->where('booking_id', $booking->id)
            ->where('status', BookingAssignmentStatus::Offered)
            ->where('expires_at', '>', now())
            ->exists();

        if ($hasActiveOffer) {
            return;
        }

        $maxRounds = max(1, app(BookingSettings::class)->max_dispatch_rounds);
        $radiusKm = $this->radiusForRound($this->round);

        $candidates = $findEligibleWorkers->execute($booking, $radiusKm, true);
        $ranked = $rankCandidates->execute($candidates, $radiusKm);

        /** @var array{worker: WorkerProfile, distance_meters: int, score: float}|null $topCandidate */
        $topCandidate = $ranked->first();

        // A customer-preferred worker (when eligible in this round) is
        // offered the booking before the top-ranked candidate.
        if ($booking->preferred_worker_id !== null) {
            $preferred = $ranked->first(
                fn (array $candidate): bool => $candidate['worker']->id === $booking->preferred_worker_id,
            );

            if ($preferred !== null) {
                $topCandidate = $preferred;
            }
        }
        if ($topCandidate !== null) {
            $createWorkerOffer->execute(
                booking: $booking,
                worker: $topCandidate['worker'],
                offerRound: $this->round,
                distanceMeters: $topCandidate['distance_meters'],
                rankingScore: $topCandidate['score'],
            );

            return;
        }

        if ($this->round < $maxRounds) {
            self::dispatch($booking->id, $this->round + 1)->onQueue('dispatch');

            return;
        }

        $failedBooking = $transitionBookingStatus->execute(
            booking: $booking,
            toStatus: BookingStatus::Failed,
            actorType: 'system',
            reasonCode: 'no_eligible_workers',
            metadata: ['rounds_attempted' => $this->round],
        );

        try {
            DispatchUpdated::dispatch($failedBooking->id, $failedBooking->status->value);
        } catch (\Throwable) {
        }

        try {
            $admins = User::permission('dispatch.manage')->get();
            if ($admins->isNotEmpty()) {
                Notification::send($admins, new DispatchFailedAdminNotification($failedBooking));
            }
        } catch (\Throwable) {
        }
    }

    private function radiusForRound(int $round): float
    {
        return match ($round) {
            1 => 2.0,
            2 => 4.0,
            default => 6.0,
        };
    }
}
