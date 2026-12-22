<?php

namespace App\Domain\Identity\Actions;

use App\Domain\Booking\Models\Booking;
use App\Domain\Customer\Models\ReferralCode;
use App\Enums\BookingStatus;
use App\Enums\UserStatus;
use App\Enums\WorkerAvailabilityStatus;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class DeleteAccountAction
{
    public function execute(User $user): void
    {
        $activeStatuses = [
            BookingStatus::Pending->value,
            BookingStatus::Searching->value,
            BookingStatus::Assigned->value,
            BookingStatus::Accepted->value,
            BookingStatus::Arriving->value,
            BookingStatus::Arrived->value,
            BookingStatus::InProgress->value,
        ];

        $hasActiveCustomerBooking = Booking::query()
            ->where('customer_id', $user->id)
            ->whereIn('status', $activeStatuses)
            ->exists();

        if ($hasActiveCustomerBooking) {
            throw ValidationException::withMessages([
                'account' => ['Cannot delete account while you have active bookings.'],
            ]);
        }

        $workerProfile = $user->workerProfile;

        if ($workerProfile !== null) {
            $hasActiveWorkerBooking = Booking::query()
                ->whereHas('assignments', fn ($query) => $query->where('worker_id', $workerProfile->id))
                ->whereIn('status', $activeStatuses)
                ->exists();

            if ($hasActiveWorkerBooking) {
                throw ValidationException::withMessages([
                    'account' => ['Cannot delete worker account while you have active bookings.'],
                ]);
            }
        }

        DB::transaction(function () use ($user, $workerProfile): void {
            $user->tokens()->delete();

            $user->devices()
                ->whereNull('revoked_at')
                ->update(['revoked_at' => now()]);

            $user->forceFill([
                'status' => UserStatus::Deleted,
                'name' => 'Deleted User',
                'phone' => null,
                'phone_verified_at' => null,
                'email' => null,
                'email_verified_at' => null,
                'password' => null,
                'remember_token' => null,
            ])->save();

            if ($workerProfile !== null) {
                $workerProfile->update([
                    'availability_status' => WorkerAvailabilityStatus::Offline,
                    'current_latitude' => null,
                    'current_longitude' => null,
                ]);
            }

            ReferralCode::query()
                ->where('user_id', $user->id)
                ->update(['is_active' => false]);
        });
    }
}
