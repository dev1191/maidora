<?php

namespace App\Domain\Payment\Actions;

use App\Domain\Booking\Models\Booking;
use App\Domain\Payment\Models\Payment;
use App\Enums\LedgerDirection;
use App\Enums\PaymentStatus;
use App\Events\DashboardMetricsUpdated;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class CapturePaymentAction
{
    public function __construct(
        private readonly AppendLedgerEntryAction $appendLedger,
    ) {}

    /**
     * Idempotently capture a payment without altering BookingStatus.
     *
     * @param  array<string, mixed>  $metadata
     */
    public function execute(
        Payment $payment,
        ?string $providerPaymentId = null,
        array $metadata = [],
        ?float $expectedAmount = null,
        ?string $expectedCurrency = null,
    ): Payment {
        return DB::transaction(function () use ($payment, $providerPaymentId, $metadata, $expectedAmount, $expectedCurrency): Payment {
            /** @var Payment $locked */
            $locked = Payment::query()
                ->whereKey($payment->id)
                ->lockForUpdate()
                ->firstOrFail();

            if ($locked->status === PaymentStatus::Paid) {
                return $locked;
            }

            if ($expectedAmount !== null && abs((float) $locked->amount - $expectedAmount) > 0.01) {
                throw ValidationException::withMessages([
                    'amount' => 'Captured amount does not match payment amount.',
                ]);
            }

            if ($expectedCurrency !== null && strtoupper($locked->currency) !== strtoupper($expectedCurrency)) {
                throw ValidationException::withMessages([
                    'currency' => 'Captured currency does not match payment currency.',
                ]);
            }

            $locked->update([
                'status' => PaymentStatus::Paid,
                'provider_payment_id' => $providerPaymentId ?? $locked->provider_payment_id,
                'paid_at' => $locked->paid_at ?? now(),
                'failed_at' => null,
                'metadata' => $metadata !== []
                    ? array_merge($locked->metadata ?? [], $metadata)
                    : $locked->metadata,
            ]);

            if ($locked->booking_id !== null) {
                Booking::query()
                    ->whereKey($locked->booking_id)
                    ->update([
                        'payment_status' => PaymentStatus::Paid,
                    ]);
            }

            $this->activateServicePack($locked);
            $this->applyBookingExtension($locked);

            event(new DashboardMetricsUpdated);

            $locked->attempts()
                ->latest('attempt_number')
                ->limit(1)
                ->update([
                    'status' => 'succeeded',
                    'provider_payment_id' => $locked->provider_payment_id,
                ]);

            $this->appendLedger->execute(
                accountCode: 'gateway_receivable',
                direction: LedgerDirection::Credit,
                amount: $locked->amount,
                currency: $locked->currency,
                description: "Payment captured ({$locked->payment_reference})",
                bookingId: $locked->booking_id,
                paymentId: $locked->id,
                idempotencyKey: "ledger-capture-{$locked->id}",
            );

            return $locked->fresh();
        });
    }

    /**
     * Activate a prepaid service pack once its purchase payment is captured.
     * Runs inside the capture transaction; only pending packs transition.
     */
    private function activateServicePack(Payment $payment): void
    {
        $customerPackId = $payment->metadata['customer_pack_id'] ?? null;

        if (! is_numeric($customerPackId)) {
            return;
        }

        $pack = DB::table('customer_packs')
            ->join('service_packs', 'service_packs.id', '=', 'customer_packs.service_pack_id')
            ->where('customer_packs.id', (int) $customerPackId)
            ->lockForUpdate()
            ->first(['customer_packs.id', 'customer_packs.status', 'service_packs.validity_days']);

        if ($pack === null || $pack->status !== 'pending_payment') {
            return;
        }

        DB::table('customer_packs')
            ->where('id', (int) $customerPackId)
            ->where('status', 'pending_payment')
            ->update([
                'status' => 'active',
                'expires_at' => now()->addDays((int) $pack->validity_days),
                'updated_at' => now(),
            ]);
    }

    /**
     * Apply a paid booking extension once its payment is captured, respecting
     * the 120-minute total extension cap re-checked under lock.
     */
    private function applyBookingExtension(Payment $payment): void
    {
        if (($payment->metadata['purpose'] ?? null) !== 'booking_extension' || $payment->booking_id === null) {
            return;
        }

        $minutes = (int) ($payment->metadata['minutes'] ?? 0);

        if ($minutes <= 0) {
            return;
        }

        $booking = DB::table('bookings')
            ->where('id', $payment->booking_id)
            ->lockForUpdate()
            ->first(['id', 'duration_minutes', 'extended_minutes', 'scheduled_end_at']);

        if ($booking === null || (int) $booking->extended_minutes + $minutes > 120) {
            return;
        }

        DB::table('bookings')
            ->where('id', $payment->booking_id)
            ->update([
                'duration_minutes' => (int) $booking->duration_minutes + $minutes,
                'extended_minutes' => (int) $booking->extended_minutes + $minutes,
                'scheduled_end_at' => $booking->scheduled_end_at !== null
                    ? now()->parse($booking->scheduled_end_at)->addMinutes($minutes)
                    : null,
                'updated_at' => now(),
            ]);
    }
}
