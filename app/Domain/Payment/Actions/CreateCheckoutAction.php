<?php

namespace App\Domain\Payment\Actions;

use App\Domain\Booking\Models\Booking;
use App\Domain\Payment\Models\Payment;
use App\Domain\Payment\Models\PaymentAttempt;
use App\Domain\Payment\Services\GatewayAdapterResolver;
use App\Enums\PaymentMethod;
use App\Enums\PaymentStatus;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class CreateCheckoutAction
{
    public function __construct(
        private readonly GatewayAdapterResolver $adapterResolver,
    ) {}

    /**
     * Initiate a payment checkout (or retry) for a booking.
     *
     * @param  array<string, mixed>  $metadata
     * @return array{payment: Payment, attempt: PaymentAttempt, checkout_payload: array<string, mixed>}
     */
    public function execute(
        Booking $booking,
        User $customer,
        PaymentMethod $method,
        ?float $amount = null,
        ?string $idempotencyKey = null,
        ?Payment $retryPayment = null,
        array $metadata = [],
    ): array {
        if ($booking->customer_id !== $customer->id) {
            throw ValidationException::withMessages([
                'booking_id' => ['You are not authorized to pay for this booking.'],
            ]);
        }

        $resolvedAmount = $amount ?? (float) $booking->total_amount;
        if ($resolvedAmount <= 0) {
            throw ValidationException::withMessages([
                'amount' => ['Payment amount must be greater than zero.'],
            ]);
        }

        return DB::transaction(function () use (
            $booking,
            $customer,
            $method,
            $amount,
            $resolvedAmount,
            $idempotencyKey,
            $retryPayment,
            $metadata,
        ): array {
            if ($idempotencyKey !== null && $retryPayment === null) {
                /** @var Payment|null $existing */
                $existing = Payment::query()
                    ->with('attempts')
                    ->where('booking_id', $booking->id)
                    ->where('customer_id', $customer->id)
                    ->where('idempotency_key', $idempotencyKey)
                    ->first();

                if ($existing !== null) {
                    /** @var PaymentAttempt $latestAttempt */
                    $latestAttempt = $existing->attempts->sortByDesc('attempt_number')->first();

                    return [
                        'payment' => $existing,
                        'attempt' => $latestAttempt,
                        'checkout_payload' => $latestAttempt->response_payload ?? [],
                    ];
                }
            }

            if ($retryPayment === null) {
                // The already-paid guard applies to main booking checkouts
                // only; explicit-amount payments (tips, extensions) may be
                // created for an already-paid booking.
                if ($amount === null) {
                    $alreadyPaid = Payment::query()
                        ->where('booking_id', $booking->id)
                        ->where('status', PaymentStatus::Paid)
                        ->exists();

                    if ($alreadyPaid) {
                        throw ValidationException::withMessages([
                            'booking_id' => 'This booking has already been paid.',
                        ]);
                    }
                }

                // Main booking checkouts (no explicit amount; tips pass an explicit
                // amount and are allowed alongside) reuse an existing pending
                // full-amount payment instead of creating a duplicate.
                if ($amount === null) {
                    /** @var Payment|null $pending */
                    $pending = Payment::query()
                        ->with('attempts')
                        ->where('booking_id', $booking->id)
                        ->where('status', PaymentStatus::Pending)
                        ->where('amount', number_format($resolvedAmount, 2, '.', ''))
                        ->latest('id')
                        ->first();

                    if ($pending !== null) {
                        /** @var PaymentAttempt|null $latestAttempt */
                        $latestAttempt = $pending->attempts->sortByDesc('attempt_number')->first();

                        if ($latestAttempt === null) {
                            throw ValidationException::withMessages([
                                'booking_id' => ['This booking already has a pending payment. Complete or retry it instead.'],
                            ]);
                        }

                        return [
                            'payment' => $pending,
                            'attempt' => $latestAttempt,
                            'checkout_payload' => $latestAttempt->response_payload ?? [],
                        ];
                    }
                }
            }

            $provider = $method->value;

            if ($retryPayment !== null) {
                /** @var Payment $payment */
                $payment = Payment::query()->whereKey($retryPayment->id)->lockForUpdate()->firstOrFail();

                if ($payment->status === PaymentStatus::Paid) {
                    throw ValidationException::withMessages([
                        'payment' => ['This payment has already been captured.'],
                    ]);
                }
                if (in_array($payment->status, [PaymentStatus::Refunded, PaymentStatus::PartiallyRefunded], true)) {
                    throw ValidationException::withMessages([
                        'payment' => ['This payment is refunded and cannot be retried.'],
                    ]);
                }

                $payment->update([
                    'payment_method' => $method,
                    'provider' => $provider,
                    'status' => PaymentStatus::Pending,
                    'failed_at' => null,
                    'metadata' => array_merge($payment->metadata ?? [], $metadata),
                ]);
            } else {
                $payment = Payment::query()->create([
                    'booking_id' => $booking->id,
                    'customer_id' => $customer->id,
                    'payment_reference' => 'PAY-'.now()->format('Ymd').'-'.Str::upper(Str::random(8)),
                    'payment_method' => $method,
                    'provider' => $provider,
                    'amount' => number_format($resolvedAmount, 2, '.', ''),
                    'refunded_amount' => '0.00',
                    'currency' => $booking->currency,
                    'status' => PaymentStatus::Pending,
                    'idempotency_key' => $idempotencyKey,
                    'metadata' => $metadata !== [] ? $metadata : null,
                ]);
            }

            $nextAttemptNumber = (int) $payment->attempts()->max('attempt_number') + 1;

            $adapter = $this->adapterResolver->resolve($provider);
            try {
                $checkout = $adapter->createCheckout($payment);
            } catch (\Throwable $e) {
                $payment->update([
                    'status' => PaymentStatus::Failed,
                    'failed_at' => now(),
                ]);

                throw ValidationException::withMessages([
                    'payment_method' => ['Payment provider error: '.$e->getMessage()],
                ]);
            }
            $checkoutPayload = $checkout['checkout_payload'];
            $checkoutPayload['expires_at'] = now()->addMinutes(30)->toIso8601String();

            $attempt = PaymentAttempt::query()->create([
                'payment_id' => $payment->id,
                'attempt_number' => $nextAttemptNumber,
                'provider' => $provider,
                'provider_order_id' => $checkout['provider_order_id'],
                'status' => 'initiated',
                'request_payload' => [
                    'amount' => (float) $payment->amount,
                    'currency' => $payment->currency,
                ],
                'response_payload' => $checkoutPayload,
            ]);

            return [
                'payment' => $payment->fresh(),
                'attempt' => $attempt,
                'checkout_payload' => $checkoutPayload,
            ];
        });
    }
}
