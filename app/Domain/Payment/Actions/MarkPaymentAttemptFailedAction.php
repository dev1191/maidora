<?php

declare(strict_types=1);

namespace App\Domain\Payment\Actions;

use App\Domain\Payment\Models\Payment;
use App\Domain\Payment\Models\PaymentAttempt;
use App\Enums\PaymentStatus;
use Illuminate\Validation\ValidationException;

class MarkPaymentAttemptFailedAction
{
    /**
     * Record a cancelled or failed native SDK attempt cleanly so the payment
     * does not sit indefinitely at pending.
     *
     * @param  array<string, mixed>  $payload
     * @return array{payment: Payment, status_code: int}
     */
    public function execute(Payment $payment, array $payload): array
    {
        if (in_array($payment->status, [
            PaymentStatus::Paid,
            PaymentStatus::Refunded,
            PaymentStatus::PartiallyRefunded,
        ], true)) {
            return ['payment' => $payment, 'status_code' => 409];
        }

        $attempt = PaymentAttempt::query()
            ->where('id', (int) $payload['attempt_id'])
            ->where('payment_id', $payment->id)
            ->first();

        if ($attempt === null) {
            throw ValidationException::withMessages([
                'attempt_id' => ['Payment attempt does not match this payment.'],
            ]);
        }

        $reason = (string) ($payload['reason'] ?? 'failed');
        $message = isset($payload['message']) ? mb_substr((string) $payload['message'], 0, 255) : null;

        $attempt->update([
            'status' => $reason === 'cancelled' ? 'cancelled' : 'failed',
            'provider_payment_id' => $payload['provider_payment_id'] ?? $attempt->provider_payment_id,
            'provider_order_id' => $payload['provider_order_id'] ?? $attempt->provider_order_id,
            'failure_code' => isset($payload['code']) ? (string) $payload['code'] : null,
            'failure_reason' => $message ?: ($reason === 'cancelled' ? 'Payment was cancelled.' : 'Payment failed.'),
            'failed_at' => now(),
        ]);

        $payment->update([
            'status' => PaymentStatus::Failed,
            'failed_at' => now(),
        ]);

        return ['payment' => $payment->fresh(), 'status_code' => 200];
    }
}
