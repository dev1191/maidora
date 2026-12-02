<?php

namespace App\Domain\Dispatch\Actions;

use App\Domain\Booking\Models\Booking;
use App\Domain\Dispatch\Events\WorkerOfferCreated;
use App\Domain\Dispatch\Jobs\ExpireOfferJob;
use App\Domain\Dispatch\Models\BookingAssignment;
use App\Domain\Worker\Models\WorkerProfile;
use App\Enums\AssignmentType;
use App\Enums\BookingAssignmentStatus;
use App\Settings\BookingSettings;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class CreateWorkerOfferAction
{
    public function execute(
        Booking $booking,
        WorkerProfile $worker,
        int $offerRound,
        int $distanceMeters,
        float $rankingScore,
    ): BookingAssignment {
        $expirySeconds = max(5, app(BookingSettings::class)->offer_expiry_seconds);
        $now = now();
        $expiresAt = $now->copy()->addSeconds($expirySeconds);

        /** @var BookingAssignment $assignment */
        $assignment = DB::transaction(function () use (
            $booking,
            $worker,
            $offerRound,
            $distanceMeters,
            $rankingScore,
            $now,
            $expiresAt,
        ): BookingAssignment {
            return BookingAssignment::query()->create([
                'booking_id' => $booking->id,
                'worker_id' => $worker->id,
                'status' => BookingAssignmentStatus::Offered,
                'offer_round' => $offerRound,
                'offer_token' => Str::uuid()->toString(),
                'offered_at' => $now,
                'expires_at' => $expiresAt,
                'distance_meters' => $distanceMeters,
                'ranking_score' => number_format($rankingScore, 4, '.', ''),
                'assignment_type' => AssignmentType::Automatic,
            ]);
        });

        WorkerOfferCreated::dispatch($assignment);

        ExpireOfferJob::dispatch($assignment->id)
            ->delay($expiresAt)
            ->onQueue('dispatch');

        return $assignment;
    }
}
