<?php

namespace App\Domain\Booking\Policies;

use App\Domain\Booking\Models\Booking;
use App\Models\User;

class BookingPolicy
{
    public function view(User $user, Booking $booking): bool
    {
        return $booking->customer_id === $user->id;
    }

    public function update(User $user, Booking $booking): bool
    {
        return $booking->customer_id === $user->id;
    }

    public function cancel(User $user, Booking $booking): bool
    {
        return $booking->customer_id === $user->id;
    }
}
