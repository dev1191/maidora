<?php

namespace App\Domain\Booking\Actions;

use App\Domain\Booking\Events\BookingCancelled;
use App\Domain\Booking\Models\Booking;
use App\Domain\Booking\Models\BookingStatusHistory;
use App\Domain\Booking\States\BookingStateMachine;
use App\Enums\BookingStatus;
use App\Enums\BookingType;
use App\Jobs\SendTemplatedNotificationJob;
use App\Models\User;
use App\Settings\BookingSettings;
use App\Settings\PricingSettings;
use Illuminate\Support\Facades\DB;

class CancelBookingAction
{
    public function execute(
        Booking $booking,
        User $actor,
        string $actorType,
        string $reasonCode,
        ?string $note = null,
    ): Booking {
        $cancelled = DB::transaction(function () use (
            $booking,
            $actor,
            $actorType,
            $reasonCode,
            $note,
        ): Booking {
            /** @var Booking $locked */
            $locked = Booking::query()->where('id', $booking->id)->lockForUpdate()->firstOrFail();

            BookingStateMachine::assertCanTransition($locked->status, BookingStatus::Cancelled);

            $fromStatus = $locked->status;
            $withinCutoff = false;

            if ($actorType === 'customer'
                && $locked->booking_type === BookingType::Scheduled
                && $locked->scheduled_start_at !== null) {
                $cutoffMinutes = app(BookingSettings::class)->cancellation_cutoff_minutes;
                $withinCutoff = now()->addMinutes($cutoffMinutes)->gt($locked->scheduled_start_at);
            }

            $cancellationFeeAmount = $withinCutoff
                ? app(PricingSettings::class)->cancellation_fee_amount
                : '0.00';

            $locked->update([
                'status' => BookingStatus::Cancelled,
                'cancellation_reason_code' => $reasonCode,
                'cancellation_fee_amount' => $cancellationFeeAmount,
                'cancelled_by' => $actor->id,
                'cancelled_at' => now(),
                'version' => $locked->version + 1,
            ]);

            BookingStatusHistory::query()->create([
                'booking_id' => $locked->id,
                'from_status' => $fromStatus,
                'to_status' => BookingStatus::Cancelled,
                'actor_type' => $actorType,
                'actor_id' => $actor->id,
                'reason_code' => $reasonCode,
                'metadata' => [
                    'note' => $note,
                    'within_cancellation_cutoff' => $withinCutoff,
                ],
                'created_at' => now(),
            ]);

            return $locked->refresh();
        });

        BookingCancelled::dispatch($cancelled);

        if ($cancelled->customer_id) {
            $cancelled->loadMissing('customer');
            $data = [
                'customer_name' => $cancelled->customer?->name ?? 'Customer',
                'booking_number' => $cancelled->booking_number,
                'reason' => $note ?? $reasonCode,
            ];
            $pushData = ['booking_id' => (string) $cancelled->id];

            SendTemplatedNotificationJob::dispatch($cancelled->customer_id, 'booking.cancelled', $data, $pushData);
            SendTemplatedNotificationJob::dispatch($cancelled->customer_id, 'booking.cancelled_push', $data, $pushData);
        }

        return $cancelled;
    }
}
