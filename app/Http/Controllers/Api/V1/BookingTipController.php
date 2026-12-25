<?php

namespace App\Http\Controllers\Api\V1;

use App\Domain\Booking\Models\Booking;
use App\Domain\Payment\Actions\CreateCheckoutAction;
use App\Domain\Payment\Actions\ResolvePaymentMethodAction;
use App\Domain\Payment\Models\Payment;
use App\Enums\PaymentMethod;
use App\Enums\PaymentStatus;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class BookingTipController extends ApiController
{
    public function store(Request $request, Booking $booking, CreateCheckoutAction $checkoutAction): JsonResponse
    {
        /** @var User $user */
        $user = $request->user();

        if ($booking->customer_id !== $user->id) {
            return $this->error('Forbidden', status: 403);
        }

        $validated = $request->validate(array_merge([
            'tip' => ['required', 'array'],
            'tip.amount_minor' => ['required', 'integer', 'min:10', 'max:5000'],
            'tip.currency' => ['sometimes', 'string', 'in:NPR,INR,USD'],
            'amount' => ['sometimes', 'integer', 'min:10', 'max:5000', 'deprecated'],
            'payment_method' => ['sometimes', 'string', 'in:cash,razorpay,stripe,paypal', 'deprecated'],
        ], ResolvePaymentMethodAction::paymentRules(), ResolvePaymentMethodAction::legacyPaymentMethodRule()));

        $amount = (int) ($validated['tip']['amount_minor'] ?? $validated['amount'] ?? 0);
        $currency = $validated['tip']['currency'] ?? 'NPR';

        $resolved = app(ResolvePaymentMethodAction::class)->execute(
            $validated['payment'] ?? null,
            $validated['payment_method'] ?? null,
        );

        $method = $resolved['paymentMethod'];

        $idempotencyKey = (string) ($request->header('Idempotency-Key')
            ?? "tip:{$user->id}:{$booking->id}:{$method->value}:{$amount}");

        // Non-gateway methods (cash, pack, credit) create the payment directly
        // without a hosted checkout session.
        if (! in_array($method, [PaymentMethod::Razorpay, PaymentMethod::Stripe, PaymentMethod::PayPal], true)) {
            $payment = Payment::query()->create([
                'booking_id' => $booking->id,
                'customer_id' => $user->id,
                'payment_reference' => 'PAY-'.now()->format('Ymd').'-'.Str::upper(Str::random(8)),
                'payment_method' => $method,
                'provider' => $method->value,
                'amount' => number_format((float) $amount, 2, '.', ''),
                'refunded_amount' => '0.00',
                'currency' => $currency,
                'status' => PaymentStatus::Paid,
                'idempotency_key' => $idempotencyKey,
                'metadata' => ['purpose' => 'tip', 'minutes' => null],
            ]);

            DB::transaction(function () use ($booking, $amount): void {
                $locked = Booking::query()
                    ->whereKey($booking->id)
                    ->lockForUpdate()
                    ->firstOrFail();

                $locked->forceFill([
                    'tip_amount' => (int) $locked->tip_amount + $amount,
                    'tip_paid_at' => now(),
                ])->save();
            });

            return $this->success([
                'booking_id' => $booking->id,
                'tip_amount' => $amount,
                'tip_currency' => $currency,
                'payment_id' => $payment->id,
                'payment_status' => $payment->status->value,
                'checkout_payload' => null,
            ], status: 201);
        }

        $result = $checkoutAction->execute(
            booking: $booking,
            customer: $user,
            method: $method,
            amount: (float) $amount,
            idempotencyKey: $idempotencyKey,
        );

        if ($result['payment']->status === PaymentStatus::Paid) {
            DB::transaction(function () use ($booking, $amount): void {
                $locked = Booking::query()
                    ->whereKey($booking->id)
                    ->lockForUpdate()
                    ->firstOrFail();

                $locked->forceFill([
                    'tip_amount' => (int) $locked->tip_amount + $amount,
                    'tip_paid_at' => now(),
                ])->save();
            });
        }

        return $this->success([
            'booking_id' => $booking->id,
            'tip_amount' => $amount,
            'tip_currency' => $currency,
            'payment_id' => $result['payment']->id,
            'payment_status' => $result['payment']->status->value,
            'checkout_payload' => $result['checkout_payload'],
        ], status: 201);
    }
}
