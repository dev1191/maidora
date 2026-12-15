<?php

namespace App\Http\Controllers\Api\V1;

use App\Domain\Booking\Models\Booking;
use App\Domain\Payment\Actions\CreateCheckoutAction;
use App\Domain\Payment\Models\Payment;
use App\Domain\Payment\Models\PaymentGateway;
use App\Enums\PaymentMethod;
use App\Enums\PaymentStatus;
use App\Models\User;
use Dedoc\Scramble\Attributes\Group;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;

#[Group('Customer - Payments')]
class PaymentController extends ApiController
{
    /**
     * List active payment gateways available for checkout.
     */
    public function gateways(): JsonResponse
    {
        $gateways = PaymentGateway::query()
            ->where('is_active', true)
            ->orderBy('sort_order')
            ->orderBy('id')
            ->get()
            ->map(fn (PaymentGateway $gateway): array => [
                'code' => $gateway->code,
                'name' => $gateway->name,
                'driver' => $gateway->driver,
                'description' => $gateway->description,
                'is_test_mode' => (bool) $gateway->is_test_mode,
            ])
            ->values();

        return $this->success($gateways);
    }

    /**
     * Initiate a payment checkout session for a booking.
     *
     * Returns `checkout_payload.checkout_url` for hosted WebView checkout (Stripe / Razorpay).
     */
    public function checkout(Request $request, CreateCheckoutAction $action): JsonResponse
    {
        $validated = $request->validate([
            'booking_id' => ['required', 'integer', 'exists:bookings,id'],
            'payment_method' => ['required', Rule::enum(PaymentMethod::class)],
        ]);

        $this->rejectWalletPaymentMethod($validated['payment_method']);

        /** @var User $customer */
        $customer = $request->user();
        /** @var Booking $booking */
        $booking = Booking::query()->findOrFail((int) $validated['booking_id']);

        $result = $action->execute(
            booking: $booking,
            customer: $customer,
            method: PaymentMethod::from((string) $validated['payment_method']),
            amount: null,
            idempotencyKey: Str::uuid()->toString(),
        );

        return $this->success([
            'payment' => $this->formatPayment($result['payment']),
            'attempt' => [
                'id' => $result['attempt']->id,
                'attempt_number' => $result['attempt']->attempt_number,
                'status' => $result['attempt']->status,
                'provider_order_id' => $result['attempt']->provider_order_id,
            ],
            'checkout_payload' => $result['checkout_payload'],
        ], status: 201);
    }

    public function show(Request $request, Payment $payment): JsonResponse
    {
        /** @var User $user */
        $user = $request->user();
        if ($payment->customer_id !== $user->id && ! $user->can('payments.view')) {
            abort(403, 'Unauthorized to view this payment.');
        }

        $payment->load(['attempts', 'refunds']);

        return $this->success($this->formatPayment($payment));
    }

    public function retry(
        Request $request,
        Payment $payment,
        CreateCheckoutAction $action,
    ): JsonResponse {
        /** @var User $customer */
        $customer = $request->user();
        if ($payment->customer_id !== $customer->id) {
            abort(403, 'Unauthorized to retry this payment.');
        }

        $validated = $request->validate([
            'payment_method' => ['nullable', Rule::enum(PaymentMethod::class)],
        ]);

        $method = isset($validated['payment_method'])
            ? PaymentMethod::from((string) $validated['payment_method'])
            : $payment->payment_method;

        $this->rejectWalletPaymentMethod($method->value);

        $result = $action->execute(
            booking: $payment->booking,
            customer: $customer,
            method: $method,
            amount: (float) $payment->amount,
            retryPayment: $payment,
        );

        return $this->success([
            'payment' => $this->formatPayment($result['payment']),
            'attempt' => [
                'id' => $result['attempt']->id,
                'attempt_number' => $result['attempt']->attempt_number,
                'status' => $result['attempt']->status,
                'provider_order_id' => $result['attempt']->provider_order_id,
            ],
            'checkout_payload' => $result['checkout_payload'],
        ]);
    }

    /**
     * @return array<string, mixed>
     */
    private function formatPayment(Payment $payment): array
    {
        $latestAttempt = $payment->relationLoaded('attempts')
            ? $payment->attempts->sortByDesc('attempt_number')->first()
            : $payment->attempts()->latest('attempt_number')->first();
        $expiresAt = $latestAttempt?->response_payload['expires_at'] ?? null;
        $retryAllowed = ! in_array($payment->status, [
            PaymentStatus::Paid,
            PaymentStatus::Refunded,
            PaymentStatus::PartiallyRefunded,
        ], true);

        return [
            'id' => $payment->id,
            'booking_id' => $payment->booking_id,
            'payment_reference' => $payment->payment_reference,
            'payment_method' => $payment->payment_method->value,
            'provider' => $payment->provider,
            'provider_payment_id' => $payment->provider_payment_id,
            'amount' => (float) $payment->amount,
            'refunded_amount' => (float) $payment->refunded_amount,
            'currency' => $payment->currency,
            'status' => $payment->status->value,
            'paid_at' => $payment->paid_at?->toIso8601String(),
            'failed_at' => $payment->failed_at?->toIso8601String(),
            'checkout_expires_at' => $expiresAt,
            'retry_allowed' => $retryAllowed,
        ];
    }

    /**
     * Reject wallet as a customer-facing checkout payment method.
     * Wallet is reserved for internal admin credit/debit operations only.
     */
    private function rejectWalletPaymentMethod(string $method): void
    {
        if ($method === 'wallet') {
            throw ValidationException::withMessages([
                'payment_method' => ['Wallet is not a valid checkout payment method.'],
            ]);
        }
    }
}
