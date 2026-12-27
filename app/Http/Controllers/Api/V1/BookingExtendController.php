<?php

namespace App\Http\Controllers\Api\V1;

use App\Domain\Booking\Models\Booking;
use App\Domain\Payment\Actions\CreateCheckoutAction;
use App\Domain\Payment\Actions\ResolvePaymentMethodAction;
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

class BookingExtendController extends ApiController
{
    /**
     * Extend an active booking (supports pay_with: pack, card, wallet, cash).
     *
     * @response array{message: string, data: array{booking_id: int, minutes: int, price: float, currency: string, duration_minutes: int, extended_minutes: int, pay_with?: string, payment_id: int|null, payment_status: string, checkout_payload: array<string, mixed>}, meta: object, errors: array<never>}
     */
    public function store(Request $request, Booking $booking, CreateCheckoutAction $checkoutAction): JsonResponse
    {
        /** @var User $user */
        $user = $request->user();

        if ($booking->customer_id !== $user->id) {
            return $this->error('Forbidden', status: 403);
        }

        if (! in_array($booking->status, [BookingStatus::Assigned, BookingStatus::Accepted, BookingStatus::Arriving, BookingStatus::Arrived, BookingStatus::InProgress], true)) {
            return $this->error('This booking cannot be extended in its current state.', status: 422);
        }

        $validated = $request->validate(array_merge([
            'minutes' => ['required', 'integer', 'in:15,30,45,60,90,120'],
            'payment_method' => ['sometimes', 'string', 'in:cash,razorpay,stripe,paypal', 'deprecated'],
            'pay_with' => ['nullable', 'string', 'in:pack,card,wallet,cash', 'deprecated'],
            'customer_pack_id' => ['nullable', 'integer', 'exists:customer_packs,id'],
        ], ResolvePaymentMethodAction::paymentRules(), ResolvePaymentMethodAction::legacyPaymentMethodRule()));

        $minutes = (int) $validated['minutes'];
        $currentExtended = (int) $booking->extended_minutes;
        if ($currentExtended + $minutes > 120) {
            return $this->error('Bookings can only be extended by up to 120 minutes total.', status: 422);
        }

        if (($validated['pay_with'] ?? null) === 'pack'
            || (isset($validated['payment']['method']) && $validated['payment']['method'] === 'pack')) {
            $extended = DB::transaction(function () use ($booking, $user, $validated, $minutes, $currentExtended): ?Booking {
                $packQuery = DB::table('customer_packs')
                    ->where('customer_id', $user->id)
                    ->where('status', 'active')
                    ->where('remaining_visits', '>', 0)
                    ->where(function ($q): void {
                        $q->whereNull('expires_at')->orWhere('expires_at', '>', now());
                    });

                if (! empty($validated['customer_pack_id'])) {
                    $packQuery->where('id', (int) $validated['customer_pack_id']);
                }

                $pack = $packQuery->lockForUpdate()->orderBy('expires_at')->first();
                if ($pack === null) {
                    return null;
                }

                $updatedRows = DB::table('customer_packs')
                    ->where('id', $pack->id)
                    ->where('remaining_visits', '>', 0)
                    ->decrement('remaining_visits');

                if ($updatedRows === 0) {
                    return null;
                }

                $booking->update([
                    'duration_minutes' => (int) $booking->duration_minutes + $minutes,
                    'extended_minutes' => $currentExtended + $minutes,
                    'scheduled_end_at' => $booking->scheduled_end_at?->copy()->addMinutes($minutes),
                ]);

                return $booking->fresh();
            });

            if ($extended === null) {
                return $this->error('No active service pack with remaining visits found.', status: 422);
            }

            return $this->success([
                'booking_id' => $extended->id,
                'minutes' => $minutes,
                'price' => 0.0,
                'currency' => strtoupper((string) (app(GeneralSettings::class)->default_currency ?: 'INR')),
                'duration_minutes' => (int) $extended->duration_minutes,
                'extended_minutes' => (int) $extended->extended_minutes,
                'pay_with' => 'pack',
                'payment_id' => null,
                'payment_status' => PaymentStatus::Paid->value,
                'checkout_payload' => ['provider' => 'pack'],
            ], status: 201);
        }

        $resolved = app(ResolvePaymentMethodAction::class)->execute(
            $validated['payment'] ?? null,
            $validated['payment_method'] ?? $validated['pay_with'] ?? null,
        );

        $method = $resolved['paymentMethod'];

        if ($method === PaymentMethod::Cash) {
            $hourlyRate = (float) (app(PricingSettings::class)->base_hourly_rate ?: 199);
            $currency = strtoupper((string) (app(GeneralSettings::class)->default_currency ?: 'NPR'));
            $price = round(($minutes / 60) * $hourlyRate, 2);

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
                'metadata' => ['purpose' => 'booking_extension', 'minutes' => $minutes],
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

        $hourlyRate = (float) (app(PricingSettings::class)->base_hourly_rate ?: 199);
        $currency = strtoupper((string) (app(GeneralSettings::class)->default_currency ?: 'NPR'));
        $price = round(($minutes / 60) * $hourlyRate, 2);
        $metadata = [
            'purpose' => 'booking_extension',
            'minutes' => $minutes,
        ];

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
