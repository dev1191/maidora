<?php

namespace App\Domain\Dispatch\Actions;

use App\Domain\Booking\Models\Booking;
use App\Domain\Dispatch\Events\WorkerOfferCreated;
use App\Domain\Dispatch\Jobs\ExpireOfferJob;
use App\Domain\Dispatch\Models\BookingAssignment;
use App\Domain\Worker\Models\WorkerProfile;
use App\Enums\AssignmentType;
use App\Enums\BookingAssignmentStatus;
use App\Events\DispatchUpdated;
use App\Jobs\SendTemplatedNotificationJob;
use App\Settings\BookingSettings;
use App\Settings\NotificationSettings;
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
        try {
            DispatchUpdated::dispatch($booking->id, $booking->status->value);
        } catch (\Throwable) {
        }

        if ($worker->user_id) {
            $booking->loadMissing(['items', 'zone']);
            $offerData = [
                'app_name' => config('app.name', 'Maidora'),
                'booking_number' => $booking->booking_number,
                'service_name' => $booking->items->first()->name_snapshot ?? 'Service',
                'area' => $booking->zone->name ?? '',
                'scheduled_at' => $booking->scheduled_start_at?->format('M d, H:i') ?? 'ASAP',
                'worker_payout' => (string) $booking->total_amount,
            ];

            SendTemplatedNotificationJob::dispatch(
                userId: $worker->user_id,
                templateKey: 'worker.offer_received',
                data: $offerData,
                pushData: ['assignment_id' => (string) $assignment->id, 'booking_id' => (string) $booking->id],
            );

            if (app(NotificationSettings::class)->sms_fallback_for_offers) {
                SendTemplatedNotificationJob::dispatch(
                    userId: $worker->user_id,
                    templateKey: 'worker.offer_sms',
                    data: $offerData,
                );
            }
        }

        ExpireOfferJob::dispatch($assignment->id)
            ->delay($expiresAt)
            ->onQueue('dispatch');

        return $assignment;
    }
}
