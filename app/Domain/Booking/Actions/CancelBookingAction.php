<?php

namespace App\Domain\Booking\Actions;

use App\Domain\Booking\Models\Booking;
use App\Domain\Booking\Models\BookingStatusHistory;
use App\Domain\Booking\States\BookingStateMachine;
use App\Domain\Dispatch\Models\BookingAssignment;
use App\Domain\Payment\Actions\CreditCustomerWalletAction;
use App\Domain\Payment\Models\Payment;
use App\Domain\Worker\Models\WorkerProfile;
use App\Enums\BookingAssignmentStatus;
use App\Enums\BookingStatus;
use App\Enums\BookingType;
use App\Enums\PaymentStatus;
use App\Enums\WorkerAvailabilityStatus;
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
            $pricingSettings = app(PricingSettings::class);
            $cancellationFeeAmount = '0.00';

            if ($actorType === 'customer') {
                if ($locked->booking_type === BookingType::Scheduled && $locked->scheduled_start_at !== null) {
                    $cutoffMinutes = app(BookingSettings::class)->cancellation_cutoff_minutes;
                    $withinCutoff = now()->addMinutes($cutoffMinutes)->gt($locked->scheduled_start_at);
                    $cancellationFeeAmount = $withinCutoff ? $pricingSettings->cancellation_fee_amount : '0.00';
                } elseif (
                    $locked->booking_type === BookingType::Instant
                    && in_array($fromStatus, [BookingStatus::Assigned, BookingStatus::Accepted, BookingStatus::Arriving, BookingStatus::Arrived], true)
                ) {
                    $cancellationFeeAmount = $pricingSettings->instant_cancel_fee_amount;
                }
            }

            $locked->update([
                'status' => BookingStatus::Cancelled,
                'cancellation_reason_code' => $reasonCode,
                'cancellation_fee_amount' => $cancellationFeeAmount,
                'cancelled_by' => $actor->id,
                'cancelled_at' => now(),
                'version' => $locked->version + 1,
            ]);

            $this->refundPackVisit($locked);
            $this->refundBookingPaymentToWallet($locked, $actor, $cancellationFeeAmount, $pricingSettings);

            $affectedAssignments = BookingAssignment::query()
                ->where('booking_id', $locked->id)
                ->whereIn('status', [
                    BookingAssignmentStatus::Offered->value,
                    BookingAssignmentStatus::Assigned->value,
                    BookingAssignmentStatus::Accepted->value,
                ])
                ->get();

            foreach ($affectedAssignments as $assignment) {
                $assignment->update([
                    'status' => BookingAssignmentStatus::Cancelled,
                    'responded_at' => $assignment->responded_at ?? now(),
                ]);

                $hasOtherActive = BookingAssignment::query()
                    ->where('worker_id', $assignment->worker_id)
                    ->where('booking_id', '!=', $locked->id)
                    ->whereIn('status', [
                        BookingAssignmentStatus::Assigned->value,
                        BookingAssignmentStatus::Accepted->value,
                    ])
                    ->exists();

                if (! $hasOtherActive) {
                    WorkerProfile::query()
                        ->whereKey($assignment->worker_id)
                        ->where('availability_status', WorkerAvailabilityStatus::Busy->value)
                        ->update(['availability_status' => WorkerAvailabilityStatus::Online->value]);
                }
            }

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

        if ($cancelled->customer_id) {
            $cancelled->loadMissing('customer');
            $data = [
                'customer_name' => $cancelled->customer->name ?? 'Customer',
                'booking_number' => $cancelled->booking_number,
                'reason' => $note ?? $reasonCode,
            ];
            $pushData = ['booking_id' => (string) $cancelled->id];

            SendTemplatedNotificationJob::dispatch($cancelled->customer_id, 'booking.cancelled', $data, $pushData);
            SendTemplatedNotificationJob::dispatch($cancelled->customer_id, 'booking.cancelled_push', $data, $pushData);
        }

        return $cancelled;
    }

    private function refundPackVisit(Booking $booking): void
    {
        $snapshot = $booking->pricing_snapshot ?? [];
        $customerPackId = isset($snapshot['pack_customer_pack_id']) ? (int) $snapshot['pack_customer_pack_id'] : 0;

        if ($customerPackId <= 0 || ! empty($snapshot['pack_visit_refunded_at'])) {
            return;
        }

        $pack = DB::table('customer_packs')
            ->where('id', $customerPackId)
            ->lockForUpdate()
            ->first(['id', 'status', 'remaining_visits', 'expires_at']);

        if ($pack === null) {
            return;
        }

        $isExpired = $pack->expires_at !== null && now()->greaterThan($pack->expires_at);
        $nextStatus = ($pack->status === 'exhausted' && ! $isExpired) ? 'active' : $pack->status;

        DB::table('customer_packs')
            ->where('id', $customerPackId)
            ->update([
                'remaining_visits' => (int) $pack->remaining_visits + 1,
                'status' => $nextStatus,
                'updated_at' => now(),
            ]);

        $snapshot['pack_visit_refunded_at'] = now()->toIso8601String();
        $booking->update(['pricing_snapshot' => $snapshot]);
    }

    private function refundBookingPaymentToWallet(
        Booking $booking,
        User $actor,
        string $cancellationFeeAmount,
        PricingSettings $pricingSettings,
    ): void {
        if (! $pricingSettings->auto_refund_cancelled_booking_to_wallet || ! $booking->customer_id) {
            return;
        }

        $paidPayment = Payment::query()
            ->where('booking_id', $booking->id)
            ->where('status', PaymentStatus::Paid)
            ->latest('id')
            ->first();

        if ($paidPayment === null || (float) $paidPayment->amount <= 0) {
            return;
        }

        $netRefund = max(0.0, round((float) $paidPayment->amount - (float) $cancellationFeeAmount, 2));

        if ($netRefund <= 0) {
            return;
        }

        $customer = $booking->customer;
        if ($customer === null) {
            return;
        }

        app(CreditCustomerWalletAction::class)->execute(
            customer: $customer,
            amount: $netRefund,
            sourceType: 'booking_cancel_refund',
            sourceId: $booking->id,
            description: "Refund for cancelled booking #{$booking->booking_number}",
            idempotencyKey: "booking-cancel-refund-{$booking->id}",
            actor: $actor,
            currency: $paidPayment->currency,
        );
    }

    private function refundBookingPaymentToWallet(
        Booking $booking,
        User $actor,
        string $cancellationFeeAmount,
        PricingSettings $pricingSettings,
    ): void {
        if (! $pricingSettings->auto_refund_cancelled_booking_to_wallet || ! $booking->customer_id) {
            return;
        }

        $paidPayment = Payment::query()
            ->where('booking_id', $booking->id)
            ->where('status', PaymentStatus::Paid)
            ->latest('id')
            ->first();

        if ($paidPayment === null || (float) $paidPayment->amount <= 0) {
            return;
        }

        $netRefund = max(0.0, round((float) $paidPayment->amount - (float) $cancellationFeeAmount, 2));

        if ($netRefund <= 0) {
            return;
        }

        $customer = $booking->customer;
        if ($customer === null) {
            return;
        }

        app(CreditCustomerWalletAction::class)->execute(
            customer: $customer,
            amount: $netRefund,
            sourceType: 'booking_cancel_refund',
            sourceId: $booking->id,
            description: "Refund for cancelled booking #{$booking->booking_number}",
            idempotencyKey: "booking-cancel-refund-{$booking->id}",
            actor: $actor,
            currency: $paidPayment->currency,
        );
    }
}
