<?php

namespace App\Http\Controllers\Api\V1;

use App\Domain\Booking\Models\Booking;
use App\Domain\Support\Actions\SubmitCustomerReviewAction;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class BookingReviewController extends ApiController
{
    public function store(
        Request $request,
        Booking $booking,
        SubmitCustomerReviewAction $action,
    ): JsonResponse {
        $validated = $request->validate([
            'rating' => ['required', 'integer', 'between:1,5'],
            'comment' => ['nullable', 'string', 'max:2000'],
            'tags' => ['nullable', 'array', 'max:10'],
            'tags.*' => ['string', 'max:40'],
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
}
