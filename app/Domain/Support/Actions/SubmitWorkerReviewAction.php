<?php

namespace App\Domain\Support\Actions;

use App\Domain\Booking\Models\Booking;
use App\Domain\Support\Models\BookingWorkerReview;
use App\Domain\Worker\Models\WorkerProfile;
use App\Enums\BookingStatus;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class SubmitWorkerReviewAction
{
    /**
     * @param  array<int, string>|null  $tags
     */
    public function execute(
        Booking $booking,
        User $workerUser,
        int $rating,
        ?string $comment = null,
        ?array $tags = null,
    ): BookingWorkerReview {
        /** @var WorkerProfile|null $worker */
        $worker = $workerUser->workerProfile;

        if (
            $worker === null
            || $booking->status !== BookingStatus::Completed
        ) {
            throw ValidationException::withMessages([
                'booking' => ['Only an assigned worker can rate a completed booking.'],
            ]);
        }

        $booking->loadMissing('activeAssignment');
        if ($booking->activeAssignment?->worker_id !== $worker->id) {
            abort(403, 'You can only rate customers from your own completed booking.');
        }

        if ($rating < 1 || $rating > 5) {
            throw ValidationException::withMessages([
                'rating' => ['Rating must be between 1 and 5.'],
            ]);
        }

        return DB::transaction(function () use (
            $booking,
            $worker,
            $rating,
            $comment,
            $tags,
        ): BookingWorkerReview {
            $alreadyReviewed = BookingWorkerReview::query()
                ->where('booking_id', $booking->id)
                ->where('worker_profile_id', $worker->id)
                ->lockForUpdate()
                ->exists();

            if ($alreadyReviewed) {
                throw ValidationException::withMessages([
                    'booking' => ['This booking has already been reviewed.'],
                ]);
            }

            return BookingWorkerReview::query()->create([
                'booking_id' => $booking->id,
                'worker_profile_id' => $worker->id,
                'customer_id' => $booking->customer_id,
                'rating' => $rating,
                'comment' => $comment,
                'tags' => $tags,
            ]);
        });
    }
}
