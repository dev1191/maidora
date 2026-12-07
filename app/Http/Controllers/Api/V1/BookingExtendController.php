<?php

namespace App\Http\Controllers\Api\V1;

use App\Domain\Booking\Models\Booking;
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

        $validated = $request->validate([
            'minutes' => ['required', 'integer', 'in:15,30,45,60,90,120'],
        ]);

        $minutes = (int) $validated['minutes'];

        $booking->forceFill([
            'duration_minutes' => (int) $booking->duration_minutes + $minutes,
            'extended_minutes' => (int) $booking->extended_minutes + $minutes,
        ])->save();

        return $this->success([
            'booking_id' => $booking->id,
            'duration_minutes' => (int) $booking->duration_minutes,
            'extended_minutes' => (int) $booking->extended_minutes,
        ]);
    }
}
