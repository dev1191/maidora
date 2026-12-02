<?php

namespace App\Domain\Support\Actions;

use App\Domain\Booking\Models\Booking;
use App\Domain\Support\Models\CustomerReview;
use App\Domain\Worker\Models\WorkerProfile;
use App\Enums\BookingStatus;
use App\Models\User;
use App\Support\LoggingContext;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class SubmitCustomerReviewAction
{
    /**
     * @param  array<int, string>|null  $tags
     */
    public function execute(
        Booking $booking,
        User $customer,
        int $rating,
        ?string $comment = null,
        ?array $tags = null,
    ): CustomerReview {
        if ($booking->customer_id !== $customer->id) {
            abort(403, 'You can only rate your own booking.');
        }

        if ($booking->status !== BookingStatus::Completed) {
            throw ValidationException::withMessages([
                'booking' => 'Only completed bookings can be rated.',
            ]);
        }

        if ($rating < 1 || $rating > 5) {
            throw ValidationException::withMessages([
                'rating' => 'Rating must be between 1 and 5.',
            ]);
        }

        $booking->loadMissing(['activeAssignment', 'assignments']);
        $workerId = $booking->activeAssignment?->worker_id
            ?? $booking->assignments->sortByDesc('id')->first()?->worker_id;

        if ($workerId === null) {
            throw ValidationException::withMessages([
                'booking' => 'No assigned worker found for this booking.',
            ]);
        }

        LoggingContext::attach([
            'booking_id' => $booking->id,
            'customer_id' => $customer->id,
            'worker_id' => $workerId,
        ]);

        return DB::transaction(function () use ($booking, $customer, $workerId, $rating, $comment, $tags): CustomerReview {
            $alreadyReviewed = CustomerReview::query()
                ->where('booking_id', $booking->id)
                ->lockForUpdate()
                ->exists();

            if ($alreadyReviewed) {
                throw ValidationException::withMessages([
                    'booking' => 'This booking has already been reviewed.',
                ]);
            }

            $review = CustomerReview::query()->create([
                'booking_id' => $booking->id,
                'customer_id' => $customer->id,
                'worker_profile_id' => $workerId,
                'rating' => $rating,
                'comment' => $comment,
                'tags' => $tags,
                'is_published' => true,
            ]);

            $stats = CustomerReview::query()
                ->where('worker_profile_id', $workerId)
                ->where('is_published', true)
                ->selectRaw('COUNT(*) as cnt, AVG(rating) as avg_rating')
                ->first();

            $worker = WorkerProfile::query()->whereKey($workerId)->lockForUpdate()->first();
            if ($worker !== null) {
                $worker->update([
                    'rating_count' => (int) ($stats->cnt ?? 0),
                    'rating_average' => number_format((float) ($stats->avg_rating ?? 0), 2, '.', ''),
                ]);
            }

            return $review->fresh();
        });
    }
}
