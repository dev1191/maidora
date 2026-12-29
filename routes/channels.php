<?php

use App\Domain\Booking\Models\Booking;
use App\Domain\Booking\Models\BookingConversation;
use App\Enums\BookingAssignmentStatus;
use App\Models\User;
use Illuminate\Support\Facades\Broadcast;

Broadcast::channel('App.Models.User.{id}', function (User $user, int $id): bool {
    return (int) $user->id === (int) $id;
});

Broadcast::channel('user.{id}', function (User $user, int $id): bool {
    return (int) $user->id === (int) $id;
});

Broadcast::channel('customer.{userId}', function (User $user, int $userId): bool {
    return $user->id === $userId;
});

Broadcast::channel('worker.{workerId}', function (User $user, int $workerId): bool {
    $workerProfile = $user->workerProfile;

    return $workerProfile !== null && $workerProfile->id === $workerId;
});

Broadcast::channel('booking.{bookingId}', function (User $user, int $bookingId): bool {
    /** @var Booking|null $booking */
    $booking = Booking::query()->find($bookingId);
    if ($booking === null) {
        return false;
    }

    if ($booking->customer_id === $user->id) {
        return true;
    }

    $workerProfile = $user->workerProfile;
    if ($workerProfile !== null) {
        $isAssignedWorker = $booking->assignments()
            ->where('worker_id', $workerProfile->id)
            ->whereIn('status', [
                BookingAssignmentStatus::Accepted->value,
                BookingAssignmentStatus::Assigned->value,
                BookingAssignmentStatus::Completed->value,
            ])
            ->exists();

        if ($isAssignedWorker) {
            return true;
        }
    }

    return $user->can('bookings.view');
});

Broadcast::channel('conversation.{conversationId}', function (User $user, int $conversationId): bool {
    $conversation = BookingConversation::query()->find($conversationId);

    return $conversation !== null && $conversation->isParticipant($user);
});

Broadcast::channel('operations.{zoneId}', function (User $user, int $zoneId): bool {
    return $user->can('dispatch.manage') || $user->can('bookings.view');
});

Broadcast::channel('admin.dispatch', function ($user) {
    return $user->can('bookings.view');
});
