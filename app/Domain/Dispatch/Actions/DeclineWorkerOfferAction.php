<?php

namespace App\Domain\Dispatch\Actions;

use App\Domain\Booking\Models\Booking;
use App\Domain\Dispatch\Jobs\DispatchBookingJob;
use App\Domain\Dispatch\Models\BookingAssignment;
use App\Domain\Worker\Models\WorkerProfile;
use App\Enums\BookingAssignmentStatus;
use App\Enums\BookingStatus;
use App\Events\DispatchUpdated;
use Illuminate\Auth\Access\AuthorizationException;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class DeclineWorkerOfferAction
{
    public function execute(
        BookingAssignment $assignment,
        WorkerProfile $worker,
        ?string $reason = null,
    ): BookingAssignment {
        if ($assignment->worker_id !== $worker->id) {
            throw new AuthorizationException('This offer does not belong to the authenticated worker.');
        }

        $lock = Cache::lock("dispatch:booking:{$assignment->booking_id}", 10);

        /** @var BookingAssignment $declined */
        $declined = $lock->block(5, function () use ($assignment, $reason): BookingAssignment {
            return DB::transaction(function () use ($assignment, $reason): BookingAssignment {
                /** @var BookingAssignment|null $locked */
                $locked = BookingAssignment::query()
                    ->whereKey($assignment->id)
                    ->lockForUpdate()
                    ->first();

                if ($locked === null || $locked->status !== BookingAssignmentStatus::Offered) {
                    throw ValidationException::withMessages([
                        'offer' => ['This dispatch offer is no longer active.'],
                    ]);
                }

                if ($locked->isOfferExpired()) {
                    $locked->update([
                        'status' => BookingAssignmentStatus::Expired,
                        'responded_at' => now(),
                    ]);

                    throw ValidationException::withMessages([
                        'offer' => ['This dispatch offer has expired.'],
                    ]);
                }

                $locked->update([
                    'status' => BookingAssignmentStatus::Rejected,
                    'responded_at' => now(),
                    'rejection_reason' => $reason,
                ]);

                return $locked->fresh();
            });
        });

        /** @var Booking|null $booking */
        $booking = Booking::query()->find($declined->booking_id);
        if ($booking !== null && $booking->status === BookingStatus::Searching) {
            DispatchBookingJob::dispatch($booking->id, max(1, $declined->offer_round))->onQueue('dispatch');

            try {
                DispatchUpdated::dispatch($booking->id, $booking->status->value);
            } catch (\Throwable) {
            }
        }

        return $declined;
    }
}
