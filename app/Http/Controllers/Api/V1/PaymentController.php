<?php

namespace App\Http\Controllers\Api\V1;

use App\Domain\Booking\Models\Booking;
use App\Domain\Payment\Actions\CreateCheckoutAction;
use App\Domain\Payment\Models\CustomerWalletTransaction;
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
     * List customer's payments with status, amount, date, and booking reference.
     *
     * Query params:
     *   status   - optional: paid, refunded, partially_refunded, pending, failed
     *   from     - optional: date (Y-m-d)
     *   to       - optional: date (Y-m-d)
     *   per_page - optional: 1-50 (default 15)
     */
    public function index(Request $request): JsonResponse
    {
        /** @var User $customer */
        $customer = $request->user();

        $validated = $request->validate([
            'status' => ['sometimes', Rule::enum(PaymentStatus::class)],
            'from' => ['sometimes', 'date_format:Y-m-d'],
            'to' => ['sometimes', 'date_format:Y-m-d'],
            'per_page' => ['sometimes', 'integer', 'min:1', 'max:50'],
        ]);

        $query = Payment::query()
            ->where('customer_id', $customer->id)
            ->with(['booking:id,booking_number,scheduled_start_at'])
            ->latest('created_at');

        if (isset($validated['status'])) {
            $query->where('status', $validated['status']);
        }

        if (isset($validated['from'])) {
            $query->where('created_at', '>=', $validated['from']);
        }

        if (isset($validated['to'])) {
            $query->where('created_at', '<=', $validated['to']);
        }

        $payments = $query->paginate((int) ($validated['per_page'] ?? 15))
            ->through(fn (Payment $payment): array => [
                'id' => $payment->id,
                'payment_reference' => $payment->payment_reference,
                'payment_method' => $payment->payment_method->value,
                'amount' => (float) $payment->amount,
                'refunded_amount' => (float) $payment->refunded_amount,
                'currency' => $payment->currency,
                'status' => $payment->status->value,
                'booking_id' => $payment->booking_id,
                'booking_number' => $payment->booking?->booking_number,
                'scheduled_start_at' => $payment->booking?->scheduled_start_at?->toIso8601String(),
                'paid_at' => $payment->paid_at?->toIso8601String(),
                'failed_at' => $payment->failed_at?->toIso8601String(),
                'created_at' => $payment->created_at->toIso8601String(),
            ]);

        return $this->success($payments);
    }

    /**
     * Get customer credit balance and transaction history.
     *
     * Query params:
     *   per_page - optional: 1-50 (default 15)
     */
    public function credits(Request $request): JsonResponse
    {
        /** @var User $customer */
        $customer = $request->user();

        $wallet = $customer->wallet;

        if ($wallet === null) {
            return $this->success([
                'balance' => 0.0,
                'currency' => 'NPR',
                'is_frozen' => false,
                'transactions' => [],
            ]);
        }

        $wallet->load(['transactions' => function ($query) {
            $query->latest('created_at');
        }]);

        $transactions = $wallet->transactions->take(50)->map(fn (CustomerWalletTransaction $tx): array => [
            'id' => $tx->id,
            'direction' => $tx->direction->value,
            'amount' => (float) $tx->amount,
            'balance_before' => (float) $tx->balance_before,
            'balance_after' => (float) $tx->balance_after,
            'source_type' => $tx->source_type,
            'source_id' => $tx->source_id,
            'description' => $tx->description,
            'created_at' => $tx->created_at->toIso8601String(),
        ]);

        return $this->success([
            'balance' => (float) $wallet->balance,
            'currency' => $wallet->currency,
            'is_frozen' => (bool) $wallet->is_frozen,
            'frozen_reason' => $wallet->frozen_reason,
            'transactions' => $transactions,
        ]);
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
