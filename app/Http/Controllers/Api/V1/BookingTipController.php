<?php

namespace App\Http\Controllers\Api\V1;

use App\Domain\Booking\Models\Booking;
use App\Domain\Payment\Actions\CreateCheckoutAction;
use App\Enums\PaymentMethod;
use App\Enums\PaymentStatus;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;

class BookingTipController extends ApiController
{
    public function store(Request $request, Booking $booking, CreateCheckoutAction $checkoutAction): JsonResponse
    {
        /** @var User $user */
        $user = $request->user();

        if ($booking->customer_id !== $user->id) {
            return $this->error('Forbidden', status: 403);
        }

        $validated = $request->validate([
            'amount' => ['required', 'integer', 'min:10', 'max:5000'],
            'payment_method' => ['required', Rule::enum(PaymentMethod::class)],
        ]);

        $amount = (int) $validated['amount'];
        $method = PaymentMethod::from((string) $validated['payment_method']);

        $idempotencyKey = (string) ($request->header('Idempotency-Key')
            ?? "tip:{$user->id}:{$booking->id}:{$method->value}:{$amount}");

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
            'payment_id' => $result['payment']->id,
            'payment_status' => $result['payment']->status->value,
            'checkout_payload' => $result['checkout_payload'],
        ], status: 201);
    }
}
