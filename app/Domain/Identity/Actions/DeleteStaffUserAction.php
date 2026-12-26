<?php

declare(strict_types=1);

namespace App\Domain\Identity\Actions;

use App\Domain\Booking\Models\Booking;
use App\Models\User;
use RuntimeException;

class DeleteStaffUserAction
{
    public function execute(User $staff, User $actor): void
    {
        if ($staff->id === $actor->id) {
            throw new RuntimeException('You cannot delete your own account.');
        }

        $bookingCount = Booking::query()
            ->where('customer_id', $staff->id)
            ->count();

        if ($bookingCount > 0) {
            throw new RuntimeException("Cannot delete staff [{$staff->name}] - they have {$bookingCount} associated bookings.");
        }

        $staff->delete();
    }
}
