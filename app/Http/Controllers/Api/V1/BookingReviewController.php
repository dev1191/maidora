<?php

namespace App\Http\Controllers\Api\V1;

use App\Domain\Booking\Models\Booking;
use App\Domain\Support\Actions\SubmitCustomerReviewAction;
use App\Domain\Support\Actions\SubmitWorkerReviewAction;
use App\Enums\RatingTag;
use App\Models\User;
use Dedoc\Scramble\Attributes\Group;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

#[Group('Customer - Reviews')]
class BookingReviewController extends ApiController
{
    public function storeByWorker(
        Request $request,
        Booking $booking,
        SubmitWorkerReviewAction $action,
    ): JsonResponse {
        $validated = $request->validate([
            'rating' => ['required', 'integer', 'between:1,5'],
            'comment' => ['nullable', 'string', 'max:2000'],
            'tags' => ['nullable', 'array', 'max:10'],
            'tags.*' => ['string', Rule::enum(RatingTag::class)],
        ]);

        /** @var User $workerUser */
        $workerUser = $request->user();

        $review = $action->execute(
            booking: $booking,
            workerUser: $workerUser,
            rating: (int) $validated['rating'],
            comment: $validated['comment'] ?? null,
            tags: $validated['tags'] ?? null,
        );

        return $this->success([
            'id' => $review->id,
            'booking_id' => $review->booking_id,
            'customer_id' => $review->customer_id,
            'rating' => $review->rating,
            'comment' => $review->comment,
            'tags' => $review->tags ?? [],
            'created_at' => $review->created_at?->toIso8601String(),
        ], status: 201);
    }

    public function store(
        Request $request,
        Booking $booking,
        SubmitCustomerReviewAction $action,
    ): JsonResponse {
        $validated = $request->validate([
            'rating' => ['required', 'integer', 'between:1,5'],
            'comment' => ['nullable', 'string', 'max:2000'],
            'tags' => ['nullable', 'array', 'max:10'],
            'tags.*' => ['string', Rule::enum(RatingTag::class)],
        ]);

        /** @var User $user */
        $user = $request->user();

        $review = $action->execute(
            booking: $booking,
            customer: $user,
            rating: (int) $validated['rating'],
            comment: $validated['comment'] ?? null,
            tags: $validated['tags'] ?? null,
        );

        return $this->success([
            'id' => $review->id,
            'booking_id' => $review->booking_id,
            'worker_profile_id' => $review->worker_profile_id,
            'rating' => $review->rating,
            'comment' => $review->comment,
            'tags' => $review->tags ?? [],
            'created_at' => $review->created_at?->toIso8601String(),
        ], status: 201);
    }

    /**
     * List available rating tags for worker or customer reviews.
     */
    public function tags(Request $request): JsonResponse
    {
        $target = (string) $request->query('target', 'worker');

        $tags = array_map(
            fn (RatingTag $tag): array => [
                'key' => $tag->value,
                'label' => $tag->label(),
            ],
            RatingTag::forTarget($target),
        );

        return $this->success($tags);
    }
}
