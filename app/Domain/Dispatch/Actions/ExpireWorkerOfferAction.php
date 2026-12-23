<?php

namespace App\Domain\Dispatch\Actions;

use App\Domain\Dispatch\Events\WorkerOfferExpired;
use App\Domain\Dispatch\Models\BookingAssignment;
use App\Enums\BookingAssignmentStatus;
use App\Events\DispatchUpdated;
use Illuminate\Support\Facades\DB;

class ExpireWorkerOfferAction
{
    public function execute(BookingAssignment $assignment): bool
    {
        /** @var BookingAssignment|null $expiredAssignment */
        $expiredAssignment = DB::transaction(function () use ($assignment): ?BookingAssignment {
            /** @var BookingAssignment|null $locked */
            $locked = BookingAssignment::query()
                ->whereKey($assignment->id)
                ->lockForUpdate()
                ->first();

            if ($locked === null || $locked->status !== BookingAssignmentStatus::Offered) {
                return null;
            }

            $locked->update([
                'status' => BookingAssignmentStatus::Expired,
                'responded_at' => now(),
            ]);

            return $locked->fresh(['booking']);
        });

        if ($expiredAssignment === null || $expiredAssignment->booking === null) {
            return false;
        }

        WorkerOfferExpired::dispatch($expiredAssignment, $expiredAssignment->booking->zone_id);

        try {
            DispatchUpdated::dispatch($expiredAssignment->booking_id, $expiredAssignment->booking->status->value);
        } catch (\Throwable) {
        }

        return true;
    }
}
