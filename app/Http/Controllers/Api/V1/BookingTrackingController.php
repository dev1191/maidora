<?php

namespace App\Http\Controllers\Api\V1;

use App\Domain\Booking\Models\Booking;
use App\Enums\BookingStatus;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;

class BookingTrackingController extends ApiController
{
    public function show(Request $request, Booking $booking): JsonResponse
    {
        Gate::authorize('view', $booking);

        $booking->load(['activeAssignment.worker.user', 'execution']);

        $assignment = $booking->activeAssignment;
        $worker = $assignment?->worker;
        $execution = $booking->execution;

        $canExposeLiveLocation = in_array($booking->status, [
            BookingStatus::Accepted,
            BookingStatus::Arriving,
            BookingStatus::Arrived,
            BookingStatus::InProgress,
        ], true);

        return $this->success([
            'booking_id' => $booking->id,
            'booking_number' => $booking->booking_number,
            'status' => $booking->status->value,
            'scheduled_start_at' => $booking->scheduled_start_at?->toIso8601String(),
            'scheduled_end_at' => $booking->scheduled_end_at?->toIso8601String(),
            'worker' => $worker !== null ? [
                'id' => $worker->id,
                'name' => $worker->display_name,
                'display_name' => $worker->display_name,
                'photo_url' => $worker->user->avatar ?? null,
                'rating' => (float) $worker->rating_average,
                'rating_average' => (float) $worker->rating_average,
                'jobs_completed' => $worker->rating_count,
                'languages' => [],
                'verified' => $worker->approval_status->value === 'approved',
                'current_latitude' => $canExposeLiveLocation && $worker->current_latitude !== null
                    ? (float) $worker->current_latitude
                    : null,
                'current_longitude' => $canExposeLiveLocation && $worker->current_longitude !== null
                    ? (float) $worker->current_longitude
                    : null,
                'location_updated_at' => $canExposeLiveLocation
                    ? $worker->location_updated_at?->toIso8601String()
                    : null,
            ] : null,
            'execution' => $execution !== null ? [
                'arrival_at' => $execution->arrival_at?->toIso8601String(),
                'start_at' => $execution->start_at?->toIso8601String(),
                'finish_at' => $execution->finish_at?->toIso8601String(),
            ] : null,
        ]);
    }
}
