<?php

namespace App\Domain\Payment\Actions;

use App\Domain\Booking\Models\Booking;
use App\Domain\Payment\Models\Payment;
use App\Domain\Payment\Models\PaymentAttempt;
use App\Domain\Payment\Services\GatewayAdapterResolver;
use App\Enums\LedgerDirection;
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
        private readonly DebitCustomerWalletAction $debitWallet,
        private readonly AppendLedgerEntryAction $appendLedger,
    ) {}

    /**
     * Initiate a payment checkout (or retry) for a booking.
     *
     * @return array{payment: Payment, attempt: PaymentAttempt, checkout_payload: array<string, mixed>}
     */
    public function execute(
        Booking $booking,
        User $customer,
        PaymentMethod $method,
        ?float $amount = null,
        ?string $idempotencyKey = null,
        ?Payment $retryPayment = null,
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
            $resolvedAmount,
            $idempotencyKey,
            $retryPayment,
        ): array {
            if ($idempotencyKey !== null && $retryPayment === null) {
                /** @var Payment|null $existing */
                $existing = Payment::query()
                    ->with('attempts')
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

            $provider = $method->value;

            if ($retryPayment !== null) {
                /** @var Payment $payment */
                $payment = Payment::query()->whereKey($retryPayment->id)->lockForUpdate()->firstOrFail();

                if ($payment->status === PaymentStatus::Paid) {
                    throw ValidationException::withMessages([
                        'payment' => ['This payment has already been captured.'],
                    ]);
                }

                $payment->update([
                    'payment_method' => $method,
                    'provider' => $provider,
                    'status' => PaymentStatus::Pending,
                    'failed_at' => null,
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
                ]);
            }

            $nextAttemptNumber = (int) $payment->attempts()->max('attempt_number') + 1;

            if ($method === PaymentMethod::Wallet) {
                $walletTx = $this->debitWallet->execute(
                    customer: $customer,
                    amount: $resolvedAmount,
                    sourceType: 'payment',
                    sourceId: $payment->id,
                    description: "Wallet payment for booking {$booking->booking_number}",
                    idempotencyKey: "wallet-pay-{$payment->id}-{$nextAttemptNumber}",
                    actor: $customer,
                );

                $payment->update([
                    'status' => PaymentStatus::Paid,
                    'provider_payment_id' => 'wallet-tx-'.$walletTx->id,
                    'paid_at' => now(),
                ]);

                $this->appendLedger->execute(
                    accountCode: 'customer_wallet_liability',
                    direction: LedgerDirection::Debit,
                    amount: $resolvedAmount,
                    currency: $payment->currency,
                    description: "Wallet checkout for {$booking->booking_number}",
                    bookingId: $booking->id,
                    paymentId: $payment->id,
                    idempotencyKey: "ledger-pay-wallet-{$payment->id}",
                );

                $attempt = PaymentAttempt::query()->create([
                    'payment_id' => $payment->id,
                    'attempt_number' => $nextAttemptNumber,
                    'provider' => 'wallet',
                    'provider_order_id' => $payment->payment_reference,
                    'provider_payment_id' => $payment->provider_payment_id,
                    'status' => 'succeeded',
                    'response_payload' => [
                        'wallet_transaction_id' => $walletTx->id,
                        'balance_after' => (float) $walletTx->balance_after,
                    ],
                ]);

                return [
                    'payment' => $payment->fresh(),
                    'attempt' => $attempt,
                    'checkout_payload' => $attempt->response_payload ?? [],
                ];
            }

            $adapter = $this->adapterResolver->resolve($provider);
            $checkout = $adapter->createCheckout($payment);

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
                'response_payload' => $checkout['checkout_payload'],
            ]);

            return [
                'payment' => $payment->fresh(),
                'attempt' => $attempt,
                'checkout_payload' => $checkout['checkout_payload'],
            ];
        });
    }
}
