<?php

namespace App\Http\Controllers\Api\V1;

use App\Domain\Catalog\Models\ServicePack;
use App\Domain\Payment\Actions\ResolvePaymentMethodAction;
use App\Domain\Payment\Models\Payment;
use App\Domain\Payment\Models\PaymentAttempt;
use App\Domain\Payment\Services\GatewayAdapterResolver;
use App\Enums\PaymentMethod;
use App\Enums\PaymentStatus;
use App\Models\User;
use App\Settings\GeneralSettings;
use App\Settings\PricingSettings;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class ServicePackController extends ApiController
{
    public function index(): JsonResponse
    {
        $pricingSettings = app(PricingSettings::class);

        $taxRate = (float) ($pricingSettings->default_tax_rate ?? 0);
        $platformFeeType = (string) ($pricingSettings->platform_fee_type ?? 'fixed_fee');
        $platformFeeAmount = (float) ($pricingSettings->platform_fee_amount ?? 0);

        $locale = app()->getLocale();

        $packs = collect(Cache::remember(
            'service_packs:active:v2',
            300,
            fn () => DB::table('service_packs')
                ->where('is_active', true)
                ->get()
                ->map(fn ($pack): array => (array) $pack)
                ->all(),
        ))
            ->map(function (array $pack) use ($taxRate, $platformFeeType, $platformFeeAmount, $locale): array {
                foreach (['name', 'description'] as $field) {
                    if (is_string($pack[$field] ?? null)) {
                        $decoded = json_decode($pack[$field], true);
                        if (is_array($decoded)) {
                            $pack[$field] = $decoded[$locale] ?? $decoded['en'] ?? reset($decoded) ?: '';
                        }
                    }
                }

                $basePrice = (float) ($pack['price'] ?? 0);

                $platformFeeComputed = $platformFeeType === 'percentage'
                    ? round($basePrice * ($platformFeeAmount / 100), 2)
                    : $platformFeeAmount;

                $taxAmount = round($basePrice * ($taxRate / 100), 2);

                $totalPrice = round($basePrice + $platformFeeComputed + $taxAmount, 2);

                return (array) $pack + [
                    'platform_fee' => [
                        'type' => $platformFeeType,
                        'rate' => $platformFeeType === 'percentage' ? $platformFeeAmount : null,
                        'amount' => $platformFeeComputed,
                    ],
                    'tax' => [
                        'type' => 'percentage',
                        'rate' => $taxRate,
                        'amount' => $taxAmount,
                    ],
                    'total_price' => $totalPrice,
                ];
            })
            ->sortBy('total_price')
            ->values();

        return $this->success($packs);
    }

    public function myPacks(Request $request): JsonResponse
    {
        /** @var User $user */
        $user = $request->user();

        $packs = DB::table('customer_packs')
            ->join('service_packs', 'customer_packs.service_pack_id', '=', 'service_packs.id')
            ->where('customer_packs.customer_id', $user->id)
            ->whereIn('customer_packs.status', ['active', 'pending_payment'])
            ->where('customer_packs.remaining_visits', '>', 0)
            ->where('customer_packs.expires_at', '>', now())
            ->select([
                'customer_packs.id',
                'customer_packs.service_pack_id',
                'service_packs.name',
                'service_packs.duration_minutes',
                'customer_packs.remaining_visits',
                'customer_packs.status',
                'customer_packs.expires_at',
            ])
            ->orderBy('customer_packs.expires_at')
            ->get()
            ->map(function (object $row): object {
                $decoded = is_string($row->name) ? json_decode($row->name, true) : null;
                if (is_array($decoded)) {
                    $locale = app()->getLocale();
                    $row->name = (string) ($decoded[$locale] ?? $decoded['en'] ?? reset($decoded) ?: '');
                }

                return $row;
            });

        return $this->success($packs);
    }

    public function purchase(Request $request, int $pack, GatewayAdapterResolver $adapterResolver): JsonResponse
    {
        /** @var User $user */
        $user = $request->user();

        $validated = $request->validate(array_merge([
            'payment_method' => ['sometimes', 'string', 'in:cash,razorpay,stripe,paypal', 'deprecated'],
            'idempotency_key' => ['sometimes', 'nullable', 'string', 'max:120'],
        ], ResolvePaymentMethodAction::paymentRules(), ResolvePaymentMethodAction::legacyPaymentMethodRule()));

        $resolved = app(ResolvePaymentMethodAction::class)->execute(
            $validated['payment'] ?? null,
            $validated['payment_method'] ?? null,
        );

        $method = $resolved['paymentMethod'];
        $idempotencyKey = (string) ($request->header('Idempotency-Key') ?? $validated['idempotency_key'] ?? '');

        /** @var array{customer_pack_id: int, payment: Payment, checkout_payload: array<string, mixed>} $result */
        $result = DB::transaction(function () use ($user, $pack, $method, $idempotencyKey, $adapterResolver): array {
            $servicePack = DB::table('service_packs')
                ->where('id', $pack)
                ->where('is_active', true)
                ->lockForUpdate()
                ->first();

            if ($servicePack === null) {
                abort(404, 'Service pack not found.');
            }

            if ($idempotencyKey !== '') {
                /** @var Payment|null $existingPayment */
                $existingPayment = Payment::query()
                    ->where('customer_id', $user->id)
                    ->where('idempotency_key', $idempotencyKey)
                    ->whereNotNull('metadata->customer_pack_id')
                    ->first();

                if ($existingPayment !== null) {
                    /** @var PaymentAttempt|null $latestAttempt */
                    $latestAttempt = $existingPayment->attempts()->latest('attempt_number')->first();

                    return [
                        'customer_pack_id' => (int) $existingPayment->metadata['customer_pack_id'],
                        'payment' => $existingPayment,
                        'checkout_payload' => $latestAttempt !== null ? ($latestAttempt->response_payload ?? []) : [],
                    ];
                }
            }

            $customerPackId = DB::table('customer_packs')->insertGetId([
                'customer_id' => $user->id,
                'service_pack_id' => $servicePack->id,
                'remaining_visits' => $servicePack->visit_count,
                'expires_at' => now()->addDays((int) $servicePack->validity_days),
                'status' => 'pending_payment',
                'created_at' => now(),
                'updated_at' => now(),
            ]);

            $currency = strtoupper((string) (app(GeneralSettings::class)->default_currency ?: 'NPR'));
            $amount = number_format((float) $servicePack->price, 2, '.', '');

            $payment = Payment::query()->create([
                'booking_id' => null,
                'customer_id' => $user->id,
                'payment_reference' => 'PAY-'.now()->format('Ymd').'-'.Str::upper(Str::random(8)),
                'payment_method' => $method,
                'provider' => $method->value,
                'amount' => $amount,
                'refunded_amount' => '0.00',
                'currency' => $currency,
                'status' => PaymentStatus::Pending,
                'idempotency_key' => $idempotencyKey !== '' ? $idempotencyKey : null,
                'metadata' => [
                    'customer_pack_id' => $customerPackId,
                    'service_pack_id' => (int) $servicePack->id,
                    'purpose' => 'service_pack_purchase',
                ],
            ]);

            $checkoutPayload = ['provider' => $method->value];

            if ($method !== PaymentMethod::Cash) {
                try {
                    $checkout = $adapterResolver->resolve($method->value)->createCheckout($payment);
                } catch (\Throwable $e) {
                    throw ValidationException::withMessages([
                        'payment_method' => ['Payment provider error: '.$e->getMessage()],
                    ]);
                }

                $checkoutPayload = $checkout['checkout_payload'];
                $checkoutPayload['expires_at'] = now()->addMinutes(30)->toIso8601String();

                PaymentAttempt::query()->create([
                    'payment_id' => $payment->id,
                    'attempt_number' => 1,
                    'provider' => $method->value,
                    'provider_order_id' => $checkout['provider_order_id'],
                    'status' => 'initiated',
                    'request_payload' => [
                        'amount' => (float) $amount,
                        'currency' => $currency,
                    ],
                    'response_payload' => $checkoutPayload,
                ]);
            }

            return [
                'customer_pack_id' => $customerPackId,
                'payment' => $payment,
                'checkout_payload' => $checkoutPayload,
            ];
        });

        $payment = $result['payment'];
        $packRow = DB::table('customer_packs')->where('id', $result['customer_pack_id'])->first();

        return $this->success([
            'customer_pack_id' => $result['customer_pack_id'],
            'status' => $packRow !== null ? $packRow->status : 'pending_payment',
            'payment_id' => $payment->id,
            'payment_reference' => $payment->payment_reference,
            'payment_status' => $payment->status->value,
            'payment_method' => $method->value,
            'amount' => (int) $payment->amount,
            'remaining_visits' => (int) ($packRow !== null ? $packRow->remaining_visits : 0),
            'checkout_payload' => $result['checkout_payload'],
        ], status: 201);
    }

    public function showCustomerPack(Request $request, int $customerPack): JsonResponse
    {
        $row = DB::table('customer_packs')
            ->where('id', $customerPack)
            ->where('customer_id', $request->user()->id)
            ->first();

        abort_if($row === null, 404);

        $pack = ServicePack::query()
            ->whereKey($row->service_pack_id)
            ->first(['id', 'name', 'description', 'visit_count', 'validity_days']);

        return $this->success([
            'id' => $row->id,
            'pack' => $pack,
            'total_credits' => (int) ($row->total_visits ?? ($pack !== null ? $pack->visit_count : 0)),
            'remaining_credits' => (int) $row->remaining_visits,
            'used_credits' => max(0, (int) ($row->total_visits ?? ($pack !== null ? $pack->visit_count : 0)) - (int) $row->remaining_visits),
            'expires_at' => $row->expires_at,
        ]);
    }
}
