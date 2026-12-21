<?php

namespace App\Http\Controllers\Api\V1;

use App\Domain\Booking\Models\Booking;
use App\Enums\BookingStatus;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class BookingExtendController extends ApiController
{
    public function store(Request $request, Booking $booking): JsonResponse
    {
        /** @var User $user */
        $user = $request->user();

        if ($booking->customer_id !== $user->id) {
            return $this->error('Forbidden', status: 403);
        }

        if (! in_array($booking->status, [BookingStatus::Assigned, BookingStatus::Arrived, BookingStatus::InProgress], true)) {
            return $this->error('This booking cannot be extended in its current state.', status: 422);
        }

        $validated = $request->validate([
            'minutes' => ['required', 'integer', 'in:15,30,45,60,90,120'],
        ]);

        $minutes = (int) $validated['minutes'];
        $currentExtended = (int) $booking->extended_minutes;
        if ($currentExtended + $minutes > 120) {
            return $this->error('Bookings can only be extended by up to 120 minutes total.', status: 422);
        }

        $booking->forceFill([
            'duration_minutes' => (int) $booking->duration_minutes + $minutes,
            'extended_minutes' => $currentExtended + $minutes,
        ])->save();

        return $this->success([
            'booking_id' => $booking->id,
            'duration_minutes' => (int) $booking->duration_minutes,
            'extended_minutes' => (int) $booking->extended_minutes,
        ]);
    }
}
