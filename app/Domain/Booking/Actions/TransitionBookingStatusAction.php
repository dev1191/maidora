<?php

namespace App\Domain\Booking\Actions;

use App\Domain\Booking\Models\Booking;
use App\Domain\Booking\Models\BookingStatusHistory;
use App\Domain\Booking\States\BookingStateMachine;
use App\Domain\Customer\Actions\RewardReferralOnBookingCompletedAction;
use App\Enums\BookingStatus;
use App\Events\BookingStatusUpdated;
use App\Events\DashboardMetricsUpdated;
use App\Jobs\SendBookingInvoiceEmailJob;
use App\Jobs\SendTemplatedNotificationJob;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class TransitionBookingStatusAction
{
    /**
     * @param  array<string, mixed>|null  $metadata
     */
    public function execute(
        Booking $booking,
        BookingStatus $toStatus,
        string $actorType,
        ?int $actorId = null,
        ?string $reasonCode = null,
        ?array $metadata = null,
    ): Booking {
        $updated = DB::transaction(function () use (
            $booking,
            $toStatus,
            $actorType,
            $actorId,
            $reasonCode,
            $metadata,
        ): Booking {
            /** @var Booking $locked */
            $locked = Booking::query()->where('id', $booking->id)->lockForUpdate()->firstOrFail();

            BookingStateMachine::assertCanTransition($locked->status, $toStatus);

            $fromStatus = $locked->status;

            $locked->update([
                'status' => $toStatus,
                'version' => $locked->version + 1,
            ]);

            BookingStatusHistory::query()->create([
                'booking_id' => $locked->id,
                'from_status' => $fromStatus,
                'to_status' => $toStatus,
                'actor_type' => $actorType,
                'actor_id' => $actorId,
                'reason_code' => $reasonCode,
                'metadata' => $metadata,
                'created_at' => now(),
            ]);

            return $locked->refresh();
        });

        $this->dispatchStatusNotifications($updated, $toStatus, $reasonCode);

        if ($toStatus === BookingStatus::Completed) {
            app(RewardReferralOnBookingCompletedAction::class)->execute($updated);
            SendBookingInvoiceEmailJob::dispatch($updated->id);
        }

        event(new DashboardMetricsUpdated);

        try {
            event(new BookingStatusUpdated(
                bookingId: $updated->id,
                customerId: $updated->customer_id,
                status: $toStatus->value,
                reasonCode: $reasonCode,
            ));
        } catch (\Throwable) {
            // Never block booking transition if Reverb is unreachable.
        }

        return $updated;
    }

    private function dispatchStatusNotifications(Booking $booking, BookingStatus $toStatus, ?string $reasonCode): void
    {
        if (! $booking->customer_id) {
            return;
        }

        $booking->loadMissing(['customer', 'items', 'activeAssignment.worker']);

        $customer = $booking->customer;
        $worker = $booking->activeAssignment?->worker;
        $firstItem = $booking->items->first();

        $data = [
            'customer_name' => $customer !== null ? $customer->name : 'Customer',
            'worker_name' => $worker !== null ? $worker->display_name : 'Professional',
            'booking_number' => $booking->booking_number,
            'service_name' => $firstItem !== null ? $firstItem->name_snapshot : 'Service',
            'scheduled_at' => format_datetime($booking->scheduled_start_at) ?? '',
            'total_amount' => (string) $booking->total_amount,
            'address' => (string) ($booking->address_snapshot['address_line'] ?? ''),
            'reason' => filled($reasonCode) ? Str::headline($reasonCode) : 'Cancelled',
        ];

        $pushData = ['booking_id' => (string) $booking->id];

        $keys = match ($toStatus) {
            BookingStatus::Assigned => ['booking.confirmed', 'booking.confirmed_push'],
            BookingStatus::Arriving => ['booking.arriving_push'],
            BookingStatus::Arrived => ['booking.arrived_push'],
            BookingStatus::InProgress => ['booking.started_push'],
            BookingStatus::Completed => ['booking.completed', 'booking.completed_push'],
            BookingStatus::Cancelled => ['booking.cancelled', 'booking.cancelled_push'],
            default => [],
        };

        foreach ($keys as $key) {
            SendTemplatedNotificationJob::dispatch(
                userId: $booking->customer_id,
                templateKey: $key,
                data: $data,
                pushData: $pushData,
            );
        }
    }
}
