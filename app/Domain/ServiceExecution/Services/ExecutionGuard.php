<?php

namespace App\Domain\ServiceExecution\Services;

use App\Domain\Booking\Models\Booking;
use App\Domain\Dispatch\Models\BookingAssignment;
use App\Domain\ServiceExecution\Models\ServiceExecution;
use App\Domain\Worker\Models\WorkerProfile;
use App\Enums\BookingAssignmentStatus;
use Illuminate\Auth\Access\AuthorizationException;

class ExecutionGuard
{
    public function requireActiveAssignment(Booking $booking, WorkerProfile $worker): BookingAssignment
    {
        /** @var BookingAssignment|null $assignment */
        $assignment = BookingAssignment::query()
            ->where('booking_id', $booking->id)
            ->where('worker_id', $worker->id)
            ->whereIn('status', [
                BookingAssignmentStatus::Accepted->value,
                BookingAssignmentStatus::Assigned->value,
            ])
            ->latest('id')
            ->first();

        if ($assignment === null) {
            throw new AuthorizationException('You are not the assigned worker for this booking.');
        }

        return $assignment;
    }

    public function ensureExecution(Booking $booking, WorkerProfile $worker): ServiceExecution
    {
        /** @var ServiceExecution $execution */
        $execution = ServiceExecution::query()->firstOrCreate(
            ['booking_id' => $booking->id],
            ['worker_id' => $worker->id],
        );

        return $execution;
    }
}
