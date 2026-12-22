<?php

namespace App\Http\Controllers\Api\V1;

use App\Domain\Booking\Models\Booking;
use App\Domain\Payment\Actions\CreateCheckoutAction;
use App\Domain\Payment\Models\Payment;
use App\Enums\BookingStatus;
use App\Enums\PaymentMethod;
use App\Enums\PaymentStatus;
use App\Models\User;
use App\Settings\GeneralSettings;
use App\Settings\PricingSettings;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;

class BookingExtendController extends ApiController
{
    public function store(Request $request, Booking $booking, CreateCheckoutAction $checkoutAction): JsonResponse
    {
        /** @var User $user */
        $user = $request->user();

        if ($booking->customer_id !== $user->id) {
            return $this->error('Forbidden', status: 403);
        }

        if (! in_array($booking->status, [BookingStatus::Assigned, BookingStatus::Arrived, BookingStatus::InProgress], true)) {
            return $this->error('This booking cannot be extended in its current state.', status: 422);
        }

        $validated = $request->validate([
            'minutes' => ['required', 'integer', 'in:15,30,45,60,90,120'],
            'payment_method' => ['required', Rule::enum(PaymentMethod::class)],
        ]);

        $minutes = (int) $validated['minutes'];
        $currentExtended = (int) $booking->extended_minutes;
        if ($currentExtended + $minutes > 120) {
            return $this->error('Bookings can only be extended by up to 120 minutes total.', status: 422);
        }

        $method = PaymentMethod::from((string) $validated['payment_method']);
        $hourlyRate = (float) (app(PricingSettings::class)->base_hourly_rate ?: 199);
        $currency = strtoupper((string) (app(GeneralSettings::class)->default_currency ?: 'NPR'));
        $price = round(($minutes / 60) * $hourlyRate, 2);
        $metadata = [
            'purpose' => 'booking_extension',
            'minutes' => $minutes,
        ];

        if ($method === PaymentMethod::Cash) {
            $payment = DB::transaction(fn (): Payment => Payment::query()->create([
                'booking_id' => $booking->id,
                'customer_id' => $user->id,
                'payment_reference' => 'PAY-'.now()->format('Ymd').'-'.Str::upper(Str::random(8)),
                'payment_method' => $method,
                'provider' => 'cash',
                'amount' => number_format($price, 2, '.', ''),
                'refunded_amount' => '0.00',
                'currency' => $currency,
                'status' => PaymentStatus::Pending,
                'metadata' => $metadata,
            ]));

            return $this->success([
                'booking_id' => $booking->id,
                'minutes' => $minutes,
                'price' => $price,
                'currency' => $currency,
                'duration_minutes' => (int) $booking->duration_minutes,
                'extended_minutes' => $currentExtended,
                'payment_id' => $payment->id,
                'payment_status' => $payment->status->value,
                'checkout_payload' => ['provider' => 'cash'],
            ], status: 201);
        }

        $idempotencyKey = (string) ($request->header('Idempotency-Key')
            ?? $request->input('idempotency_key')
            ?? "extend:{$booking->id}:{$currentExtended}:{$minutes}:{$method->value}");

        $result = $checkoutAction->execute(
            booking: $booking,
            customer: $user,
            method: $method,
            amount: $price,
            idempotencyKey: $idempotencyKey,
            metadata: $metadata,
        );

        return $this->success([
            'booking_id' => $booking->id,
            'minutes' => $minutes,
            'price' => $price,
            'currency' => $currency,
            'duration_minutes' => (int) $booking->duration_minutes,
            'extended_minutes' => $currentExtended,
            'payment_id' => $result['payment']->id,
            'payment_status' => $result['payment']->status->value,
            'checkout_payload' => $result['checkout_payload'],
        ], status: 201);
    }
}
