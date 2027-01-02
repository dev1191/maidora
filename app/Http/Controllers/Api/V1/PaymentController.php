<?php

namespace App\Http\Controllers\Api\V1;

use App\Domain\Booking\Models\Booking;
use App\Domain\Payment\Actions\CapturePaymentAction;
use App\Domain\Payment\Actions\CreateCheckoutAction;
use App\Domain\Payment\Actions\DebitCustomerWalletAction;
use App\Domain\Payment\Actions\ResolvePaymentMethodAction;
use App\Domain\Payment\Actions\VerifyAndCapturePaymentAction;
use App\Domain\Payment\Models\CustomerWalletTransaction;
use App\Domain\Payment\Models\Payment;
use App\Domain\Payment\Actions\BuildSdkCheckoutPayloadAction;
use App\Domain\Payment\Actions\ConfirmSdkPaymentAction;
use App\Domain\Payment\Actions\MarkPaymentAttemptFailedAction;
use App\Domain\Payment\Models\PaymentGateway;
use App\Enums\PaymentMethod;
use App\Enums\PaymentStatus;
use App\Models\User;
use App\Settings\GeneralSettings;
use Dedoc\Scramble\Attributes\Group;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;
use Razorpay\Api\Api;
use Razorpay\Api\Payment as RazorpayPayment;
use Razorpay\Api\PaymentLink;
use Srmklive\PayPal\Services\PayPal as PayPalClient;
use Stripe\StripeClient;

#[Group('Customer - Payments')]
class PaymentController extends ApiController
{
    public function __construct(
        private readonly CapturePaymentAction $capturePayment,
    ) {}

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
                'checkout_mode' => $gateway->driver === 'cash' ? null : $gateway->checkoutMode(),
                'sdk' => $gateway->driver === 'cash' ? null : $gateway->publicSdkConfig(),
            ])
            ->values();

        return $this->success($gateways);
    }

    /**
     * Confirm a native SDK payment result (fast path alongside webhooks).
     */
    public function confirm(
        Request $request,
        Payment $payment,
        ConfirmSdkPaymentAction $action,
    ): JsonResponse {
        $user = $request->user();
        if ($user === null || (int) $payment->customer_id !== (int) $user->id) {
            return $this->error('Forbidden.', 403);
        }

        $validated = $request->validate([
            'attempt_id' => ['required', 'integer'],
            'provider' => ['required', 'string', 'in:razorpay,stripe,paypal'],
            'razorpay_payment_id' => ['nullable', 'string'],
            'razorpay_order_id' => ['nullable', 'string'],
            'razorpay_signature' => ['nullable', 'string'],
            'stripe_payment_intent_id' => ['nullable', 'string'],
            'paypal_order_id' => ['nullable', 'string'],
            'paypal_payer_id' => ['nullable', 'string'],
        ]);

        $result = $action->execute($payment, $validated);

        return response()->json([
            'message' => $result['status_code'] === 200 ? 'Success' : 'Payment cannot be confirmed in current state.',
            'data' => ['payment' => $result['payment']],
            'meta' => ['server_time' => now()->toIso8601String()],
            'errors' => [],
        ], $result['status_code']);
    }

    /**
     * Record a cancelled or failed native SDK attempt cleanly.
     */
    public function attemptFailed(
        Request $request,
        Payment $payment,
        MarkPaymentAttemptFailedAction $action,
    ): JsonResponse {
        $user = $request->user();
        if ($user === null || (int) $payment->customer_id !== (int) $user->id) {
            return $this->error('Forbidden.', 403);
        }

        $validated = $request->validate([
            'attempt_id' => ['required', 'integer'],
            'provider' => ['required', 'string', 'in:razorpay,stripe,paypal'],
            'reason' => ['required', 'string', 'in:cancelled,failed,network,sdk_error'],
            'code' => ['nullable', 'string', 'max:100'],
            'message' => ['nullable', 'string', 'max:500'],
            'provider_payment_id' => ['nullable', 'string'],
            'provider_order_id' => ['nullable', 'string'],
        ]);

        $result = $action->execute($payment, $validated);

        return response()->json([
            'message' => $result['status_code'] === 200 ? 'Success' : 'Payment cannot be marked failed in current state.',
            'data' => ['payment' => $result['payment']],
            'meta' => ['server_time' => now()->toIso8601String()],
            'errors' => [],
        ], $result['status_code']);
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
                'currency' => strtoupper((string) (app(GeneralSettings::class)->default_currency ?: 'INR')),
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
        $data = $request->validate(array_merge([
            'booking_id' => ['required', 'integer', 'exists:bookings,id'],
            'checkout_mode' => ['nullable', 'string', 'in:web,sdk'],
        ], ResolvePaymentMethodAction::paymentRules(), ResolvePaymentMethodAction::legacyPaymentMethodRule()));

        if (! isset($data['payment_method']) && ! isset($data['payment'])) {
            throw ValidationException::withMessages([
                'payment_method' => ['The payment_method field is required when payment is not provided.'],
                'payment' => ['The payment field is required when payment_method is not provided.'],
            ]);
        }

        $resolved = app(ResolvePaymentMethodAction::class)->execute(
            $data['payment'] ?? null,
            $data['payment_method'] ?? null,
        );

        $paymentMethod = $resolved['paymentMethod'];
        $gateway = $resolved['gateway'];

        $this->rejectWalletPaymentMethod($paymentMethod->value);

        /** @var User $customer */
        $customer = $request->user();
        /** @var Booking $booking */
        $booking = Booking::query()->findOrFail((int) $data['booking_id']);

        abort_unless($booking->customer_id === $customer->id, 403);

        $idempotencyKey = (string) ($request->header('Idempotency-Key')
            ?? $request->input('idempotency_key')
            ?? "checkout:{$customer->id}:{$booking->id}:{$paymentMethod->value}");

        // Non-gateway methods (cash, pack, credit) handle side effects explicitly
        // without creating a hosted checkout session.
        if (! in_array($paymentMethod, [PaymentMethod::Razorpay, PaymentMethod::Stripe, PaymentMethod::PayPal], true)) {
            $currency = strtoupper((string) ($booking->currency ?? app(GeneralSettings::class)->default_currency ?: 'NPR'));
            $amount = (float) $booking->total_amount;

            if ($paymentMethod === PaymentMethod::Cash) {
                $payment = Payment::query()->create([
                    'booking_id' => $booking->id,
                    'customer_id' => $customer->id,
                    'payment_reference' => 'PAY-'.now()->format('Ymd').'-'.Str::upper(Str::random(8)),
                    'payment_method' => $paymentMethod,
                    'provider' => 'cash',
                    'amount' => number_format($amount, 2, '.', ''),
                    'refunded_amount' => '0.00',
                    'currency' => $currency,
                    'status' => PaymentStatus::Pending,
                    'idempotency_key' => $idempotencyKey,
                    'metadata' => [
                        'gateway' => $gateway,
                    ],
                ]);

                return $this->success([
                    'payment' => $this->formatPayment($payment),
                    'attempt' => null,
                    'checkout_payload' => null,
                ], status: 201);
            }

            $captureAction = app(CapturePaymentAction::class);

            if ($paymentMethod === PaymentMethod::Pack) {
                $customerPackId = isset($data['payment']['customer_pack_id']) ? (int) $data['payment']['customer_pack_id'] : null;

                $payment = DB::transaction(function () use ($booking, $customer, $paymentMethod, $currency, $amount, $idempotencyKey, $gateway, $customerPackId, $captureAction): ?Payment {
                    $packQuery = DB::table('customer_packs')
                        ->where('customer_id', $customer->id)
                        ->where('status', 'active')
                        ->where('remaining_visits', '>', 0)
                        ->where(function ($q): void {
                            $q->whereNull('expires_at')->orWhere('expires_at', '>', now());
                        });

                    if ($customerPackId !== null && $customerPackId > 0) {
                        $packQuery->where('id', $customerPackId);
                    }

                    $pack = $packQuery->lockForUpdate()->orderBy('expires_at')->first();
                    if ($pack === null) {
                        return null;
                    }

                    $decremented = DB::table('customer_packs')
                        ->where('id', $pack->id)
                        ->where('remaining_visits', '>', 0)
                        ->decrement('remaining_visits');

                    if ($decremented === 0) {
                        return null;
                    }

                    $payment = Payment::query()->create([
                        'booking_id' => $booking->id,
                        'customer_id' => $customer->id,
                        'payment_reference' => 'PAY-'.now()->format('Ymd').'-'.Str::upper(Str::random(8)),
                        'payment_method' => $paymentMethod,
                        'provider' => 'pack',
                        'amount' => number_format($amount, 2, '.', ''),
                        'refunded_amount' => '0.00',
                        'currency' => $currency,
                        'status' => PaymentStatus::Pending,
                        'idempotency_key' => $idempotencyKey,
                        'metadata' => [
                            'customer_pack_id' => $pack->id,
                            'gateway' => $gateway,
                        ],
                    ]);

                    return $captureAction->execute($payment, metadata: ['customer_pack_id' => $pack->id]);
                });

                if ($payment === null) {
                    return $this->error('No active service pack with remaining visits found.', status: 422);
                }

                return $this->success([
                    'payment' => $this->formatPayment($payment),
                    'attempt' => null,
                    'checkout_payload' => null,
                ], status: 201);
            }

            if ($paymentMethod === PaymentMethod::Credit) {
                $debitWallet = app(DebitCustomerWalletAction::class);

                $payment = DB::transaction(function () use ($booking, $customer, $paymentMethod, $currency, $amount, $idempotencyKey, $gateway, $debitWallet, $captureAction): Payment {
                    $debitWallet->execute(
                        customer: $customer,
                        amount: $amount,
                        sourceType: 'booking_payment',
                        sourceId: $booking->id,
                        description: "Wallet payment for booking {$booking->booking_number}",
                        idempotencyKey: "wallet-debit:{$idempotencyKey}",
                        actor: $customer,
                    );

                    $payment = Payment::query()->create([
                        'booking_id' => $booking->id,
                        'customer_id' => $customer->id,
                        'payment_reference' => 'PAY-'.now()->format('Ymd').'-'.Str::upper(Str::random(8)),
                        'payment_method' => $paymentMethod,
                        'provider' => 'credit',
                        'amount' => number_format($amount, 2, '.', ''),
                        'refunded_amount' => '0.00',
                        'currency' => $currency,
                        'status' => PaymentStatus::Pending,
                        'idempotency_key' => $idempotencyKey,
                        'metadata' => [
                            'use_credit' => true,
                            'gateway' => $gateway,
                        ],
                    ]);

                    return $captureAction->execute($payment, metadata: ['use_credit' => true]);
                });

                return $this->success([
                    'payment' => $this->formatPayment($payment),
                    'attempt' => null,
                    'checkout_payload' => null,
                ], status: 201);
            }
        }

        $requestedMode = (string) ($data['checkout_mode'] ?? 'web');

        // Native SDK mode: create Payment + Attempt directly and call the SDK
        // Orders API (skips hosted Payment Link creation and avoids its 30-link
        // cap in Razorpay test mode).
        if ($requestedMode === 'sdk') {
            $gatewayModel = PaymentGateway::query()
                ->where('driver', $paymentMethod->value)
                ->orWhere('code', $gateway)
                ->first();

            if ($gatewayModel !== null) {
                $currency = strtoupper((string) ($booking->currency ?? app(GeneralSettings::class)->default_currency ?: 'INR'));
                $payment = Payment::query()->create([
                    'booking_id' => $booking->id,
                    'customer_id' => $customer->id,
                    'payment_reference' => 'PAY-'.now()->format('Ymd').'-'.Str::upper(Str::random(8)),
                    'payment_method' => $paymentMethod,
                    'provider' => $paymentMethod->value,
                    'amount' => number_format((float) $booking->total_amount, 2, '.', ''),
                    'refunded_amount' => '0.00',
                    'currency' => $currency,
                    'status' => PaymentStatus::Pending,
                    'checkout_expires_at' => now()->addMinutes(30),
                    'idempotency_key' => $idempotencyKey,
                    'metadata' => ['gateway' => $gateway],
                ]);

                $attempt = $payment->attempts()->create([
                    'attempt_number' => 1,
                    'provider' => $paymentMethod->value,
                    'status' => 'pending',
                    'mode' => 'sdk',
                ]);

                $checkout = app(BuildSdkCheckoutPayloadAction::class)->execute(
                    payment: $payment,
                    attempt: $attempt,
                    gateway: $gatewayModel,
                    purpose: 'booking',
                    webCheckoutUrl: null,
                );

                if ($checkout !== null) {
                    $attempt = $attempt->fresh();

                    return $this->success([
                        'payment' => $this->formatPayment($payment),
                        'attempt' => [
                            'id' => $attempt->id,
                            'attempt_number' => $attempt->attempt_number,
                            'status' => $attempt->status,
                            'mode' => $attempt->mode ?? 'sdk',
                            'provider_order_id' => $attempt->provider_order_id,
                        ],
                        'checkout' => $checkout,
                        'checkout_payload' => null,
                    ], status: 201);
                }
            }
        }

        $result = $action->execute(
            booking: $booking,
            customer: $customer,
            method: $paymentMethod,
            amount: null,
            idempotencyKey: $idempotencyKey,
        );

        $webUrl = $result['checkout_payload']['checkout_url'] ?? null;
        $checkout = [
            'mode' => 'web',
            'provider' => $paymentMethod->value,
            'payment_id' => $result['payment']->id,
            'attempt_id' => $result['attempt']->id,
            'payment_reference' => $result['payment']->payment_reference,
            'purpose' => 'booking',
            'amount_minor' => (int) round(((float) $result['payment']->amount) * 100),
            'currency' => strtoupper((string) $result['payment']->currency),
            'expires_at' => ($result['payment']->checkout_expires_at ?? now()->addMinutes(30))->toIso8601String(),
            'checkout_url' => is_string($webUrl) ? $webUrl : null,
            'return_url_prefix' => null,
            'sdk' => null,
        ];

        $attempt = $result['attempt']->fresh();

        return $this->success([
            'payment' => $this->formatPayment($result['payment']),
            'attempt' => [
                'id' => $attempt->id,
                'attempt_number' => $attempt->attempt_number,
                'status' => $attempt->status,
                'mode' => $attempt->mode ?? 'web',
                'provider_order_id' => $attempt->provider_order_id,
            ],
            'checkout' => $checkout,
            'checkout_payload' => $result['checkout_payload'],
        ], status: 201);
    }

    public function show(Request $request, Payment $payment): JsonResponse
    {
        /** @var User|null $user */
        $user = $request->user();

        // Gateway redirect callbacks (Razorpay, Stripe, PayPal) reach this URL
        // from the customer's browser after payment completes. These redirects
        // carry no Sanctum session, so this endpoint stays outside auth:sanctum.
        // It is read-only by default, but acts as a safety net: if the webhook
        // job failed and the payment is still pending, we verify the callback
        // against the provider and capture directly so the payment is never
        // stuck at Pending.
        if ($user === null) {
            if ($request->query('status') === 'success') {
                $this->reconcileCallbackSafetyNet($request, $payment);
                $payment->refresh();
            }

            if ($payment->status === PaymentStatus::Pending && in_array($payment->provider, ['razorpay', 'stripe', 'paypal'], true) && $payment->created_at->lt(now()->subSeconds(60))) {
                if (Cache::add("payment_poll_lock:{$payment->id}", true, 30)) {
                    try {
                        app(VerifyAndCapturePaymentAction::class)->execute($payment);
                    } catch (\Throwable) {
                        // Leave payment pending if gateway isn't paid yet or unreachable.
                    }
                    $payment->refresh();
                }
            }

            return $this->success([
                'id' => $payment->id,
                'status' => $payment->status->value,
            ]);
        }

        if ($payment->customer_id !== $user->id && ! $user->can('payments.view')) {
            abort(403, 'Unauthorized to view this payment.');
        }

        if ($payment->status === PaymentStatus::Pending && in_array($payment->provider, ['razorpay', 'stripe', 'paypal'], true)) {
            if (Cache::add("payment_poll_lock:{$payment->id}", true, 30)) {
                try {
                    app(VerifyAndCapturePaymentAction::class)->execute($payment);
                } catch (\Throwable) {
                    // Leave payment pending if gateway isn't paid yet or unreachable.
                }
                $payment->refresh();
            }
        }

        $payment->load(['attempts', 'refunds']);

        return $this->success($this->formatPayment($payment));
    }

    /**
     * When the mobile app polls GET /api/v1/payments/{id} after returning from
     * an external browser/UPI app, the redirect callback may have been dropped.
     * Query Razorpay directly for paid Payment Links and capture if paid.
     */
    private function reconcilePendingRazorpayPaymentLink(Payment $payment): void
    {
        if (! Cache::add("rzp_poll_lock:{$payment->id}", true, 10)) {
            return;
        }

        $plinkId = (string) ($payment->attempts()->latest('id')->value('provider_order_id') ?? '');
        if (! str_starts_with($plinkId, 'plink_')) {
            return;
        }

        $gateway = PaymentGateway::query()->where('code', 'razorpay')->first();
        $keyId = (string) ($gateway?->credential('key_id') ?? config('services.razorpay.key', ''));
        $keySecret = (string) ($gateway?->credential('key_secret') ?? config('services.razorpay.secret', ''));

        if ($keyId === '' || $keySecret === '') {
            return;
        }

        try {
            $api = new Api($keyId, $keySecret);
            $link = (new PaymentLink)->fetch($plinkId);

            if (($link['status'] ?? null) !== 'paid') {
                return;
            }

            $firstPayment = $link['payments'][0] ?? null;
            $providerPaymentId = ($firstPayment !== null && isset($firstPayment['payment_id']))
                ? (string) $firstPayment['payment_id']
                : null;
            $providerAmount = filled($providerPaymentId)
                ? $this->fetchRazorpayCapturedAmount($gateway, (string) $providerPaymentId, (float) $payment->amount)
                : ['amount' => null, 'currency' => null];

            $this->capturePayment->execute(
                $payment,
                providerPaymentId: filled($providerPaymentId) ? (string) $providerPaymentId : null,
                metadata: ['source' => 'razorpay_poll_safety_net'],
                expectedAmount: $providerAmount['amount'],
                expectedCurrency: $providerAmount['currency'],
            );
        } catch (\Throwable) {
            // Leave payment pending if Razorpay API is unreachable.
        }
    }

    /**
     * Verify the provider redirect callback and capture the payment if the
     * webhook was missed. Each provider signs/verifies differently:
     *   - Razorpay: HMAC_SHA256 of "order_id|payment_id" on the callback itself
     *   - Stripe:   Retrieve checkout session via Stripe API, check payment_status
     *   - PayPal:   Retrieve order via PayPal API, check status === COMPLETED
     */
    private function reconcileCallbackSafetyNet(Request $request, Payment $payment): void
    {
        if ($payment->status === PaymentStatus::Paid) {
            return;
        }

        match ($payment->provider) {
            'razorpay' => $this->reconcileRazorpayCallback($request, $payment),
            'stripe' => $this->reconcileStripeCallback($request, $payment),
            'paypal' => $this->reconcilePayPalCallback($request, $payment),
            default => null,
        };
    }

    /**
     * Verify the Razorpay redirect callback signature and capture the payment
     * if the webhook was missed.
     *   - Orders API: HMAC_SHA256("order_id|payment_id", key_secret)
     *   - Payment Links API: HMAC_SHA256("link_id|reference_id|link_status|payment_id", key_secret)
     */
    private function reconcileRazorpayCallback(Request $request, Payment $payment): void
    {
        $gateway = PaymentGateway::query()->where('code', 'razorpay')->first();
        $secret = (string) ($gateway?->credential('key_secret') ?? config('services.razorpay.secret', ''));

        $paymentId = $request->query('razorpay_payment_id');
        $signature = $request->query('razorpay_signature');

        if (! filled($secret) || ! filled($paymentId) || ! filled($signature)) {
            $this->reconcilePendingRazorpayPaymentLink($payment);

            return;
        }

        $paymentLinkId = $request->query('razorpay_payment_link_id');
        $orderId = $request->query('razorpay_order_id');
        $expectedProviderOrderId = (string) ($payment->attempts()->latest('id')->value('provider_order_id') ?? '');

        if (filled($paymentLinkId)) {
            $referenceId = (string) $request->query('razorpay_payment_link_reference_id', '');
            $linkStatus = (string) $request->query('razorpay_payment_link_status', '');

            if ($linkStatus !== 'paid' || ! filled($expectedProviderOrderId) || ! hash_equals($expectedProviderOrderId, (string) $paymentLinkId)) {
                return;
            }

            $expected = hash_hmac('sha256', "{$paymentLinkId}|{$referenceId}|{$linkStatus}|{$paymentId}", $secret);
        } elseif (filled($orderId)) {
            if (! filled($expectedProviderOrderId) || ! hash_equals($expectedProviderOrderId, (string) $orderId)) {
                return;
            }

            $expected = hash_hmac('sha256', "{$orderId}|{$paymentId}", $secret);
        } else {
            return;
        }

        if (! hash_equals($expected, (string) $signature)) {
            return;
        }

        $providerAmount = $this->fetchRazorpayCapturedAmount($gateway, (string) $paymentId, (float) $payment->amount);

        $this->capturePayment->execute(
            $payment,
            providerPaymentId: (string) $paymentId,
            metadata: ['source' => 'razorpay_callback_safety_net'],
            expectedAmount: $providerAmount['amount'],
            expectedCurrency: $providerAmount['currency'],
        );
    }

    /**
     * Verify the Stripe checkout session via the Stripe API and capture the
     * payment if the session is paid. Stripe's redirect callback includes
     * `session_id` (replaces {CHECKOUT_SESSION_ID} in the success_url).
     */
    private function reconcileStripeCallback(Request $request, Payment $payment): void
    {
        $sessionId = $request->query('session_id');
        if (! filled($sessionId)) {
            return;
        }

        $gateway = PaymentGateway::query()->where('code', 'stripe')->first();
        $secretKey = (string) ($gateway?->credential('secret_key') ?? config('services.stripe.secret', ''));
        if (! filled($secretKey)) {
            return;
        }

        try {
            $client = new StripeClient($secretKey);
            $session = $client->checkout->sessions->retrieve($sessionId);

            if ((string) $session->payment_status !== 'paid') {
                return;
            }

            $expectedOrderId = (string) ($payment->attempts()->latest('id')->value('provider_order_id') ?? '');
            $metaPaymentId = $session->metadata['payment_id'] ?? null;
            $matchesOrder = filled($expectedOrderId) && hash_equals($expectedOrderId, (string) $session->id);
            $matchesMeta = filled($metaPaymentId) && hash_equals((string) $payment->id, (string) $metaPaymentId);
            if (! $matchesOrder && ! $matchesMeta) {
                return;
            }

            $this->capturePayment->execute(
                $payment,
                providerPaymentId: is_string($session->payment_intent) ? $session->payment_intent : $sessionId,
                metadata: ['source' => 'stripe_callback_safety_net'],
                expectedAmount: isset($session->amount_total) ? ((float) $session->amount_total) / 100 : null,
                expectedCurrency: isset($session->currency) ? strtoupper((string) $session->currency) : null,
            );
        } catch (\Throwable) {
            // Swallow errors - the webhook remains the source of truth.
        }
    }

    /**
     * Verify the PayPal order via the PayPal API and capture the payment if
     * the order is completed. PayPal appends `token` (order ID) to the
     * return_url redirect.
     */
    private function reconcilePayPalCallback(Request $request, Payment $payment): void
    {
        $token = $request->query('token');
        if (! filled($token)) {
            return;
        }

        $gateway = PaymentGateway::query()->where('code', 'paypal')->first();
        $mode = ($gateway === null || $gateway->is_test_mode) ? 'sandbox' : 'live';
        $clientId = (string) ($gateway?->credential('client_id') ?? config("paypal.{$mode}.client_id", ''));
        $clientSecret = (string) ($gateway?->credential('client_secret') ?? config("paypal.{$mode}.client_secret", ''));
        if (! filled($clientId) || ! filled($clientSecret)) {
            return;
        }

        try {
            // Pass credentials directly to the constructor; the SDK's empty
            // constructor falls back to config('paypal'), which is seeded with
            // empty credentials by its service provider.
            $provider = new PayPalClient([
                'mode' => $mode,
                $mode => ['client_id' => $clientId, 'client_secret' => $clientSecret],
                'payment_action' => 'Sale',
                'currency' => 'USD',
                'notify_url' => url('/api/v1/webhooks/payments/paypal'),
                'validate_ssl' => true,
            ]);

            $order = $provider->showOrderDetails($token);
            if (! is_array($order) || (string) ($order['status'] ?? '') !== 'COMPLETED') {
                return;
            }

            $expectedOrderId = (string) ($payment->attempts()->latest('id')->value('provider_order_id') ?? '');
            $orderId = (string) ($order['id'] ?? '');
            if (! filled($expectedOrderId) || ! hash_equals($expectedOrderId, $orderId)) {
                return;
            }

            $captureId = $order['purchase_units'][0]['payments']['captures'][0]['id'] ?? null;
            $captureAmount = $order['purchase_units'][0]['payments']['captures'][0]['amount'] ?? $order['purchase_units'][0]['amount'] ?? [];

            $this->capturePayment->execute(
                $payment,
                providerPaymentId: $captureId ?? $token,
                metadata: ['source' => 'paypal_callback_safety_net'],
                expectedAmount: isset($captureAmount['value']) ? (float) $captureAmount['value'] : null,
                expectedCurrency: isset($captureAmount['currency_code']) ? strtoupper((string) $captureAmount['currency_code']) : null,
            );
        } catch (\Throwable) {
            // Swallow errors - the webhook remains the source of truth.
        }
    }

    /**
     * Fetch the captured amount/currency from Razorpay when credentials are
     * configured. Returns nulls when unavailable (testing/unconfigured), in
     * which case capture proceeds on signature + order binding alone.
     *
     * @return array{amount: float|null, currency: string|null}
     */
    private function fetchRazorpayCapturedAmount(?PaymentGateway $gateway, string $paymentId, float $dbAmount): array
    {
        $keyId = (string) ($gateway?->credential('key_id') ?? config('services.razorpay.key', ''));
        $keySecret = (string) ($gateway?->credential('key_secret') ?? config('services.razorpay.secret', ''));

        if ($keyId === '' || $keySecret === '' || $paymentId === '') {
            return ['amount' => null, 'currency' => null];
        }

        try {
            new Api($keyId, $keySecret);
            $rp = (new RazorpayPayment)->fetch($paymentId);
            $gross = isset($rp['amount']) ? ((float) $rp['amount']) / 100 : null;
            $net = $gross !== null ? $gross - (((float) ($rp['fee'] ?? 0)) / 100) : null;

            // Customer fee bearer adds Razorpay's fee on top of the order amount.
            $amount = ($gross !== null && abs($gross - $dbAmount) > 0.01 && abs($net - $dbAmount) <= 0.01)
                ? $net
                : $gross;

            return [
                'amount' => $amount,
                'currency' => isset($rp['currency']) ? strtoupper((string) $rp['currency']) : null,
            ];
        } catch (\Throwable) {
            return ['amount' => null, 'currency' => null];
        }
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

        $validated = $request->validate(array_merge(
            ResolvePaymentMethodAction::paymentRules(),
            ResolvePaymentMethodAction::legacyPaymentMethodRule(),
        ));

        if (isset($validated['payment']['method']) || isset($validated['payment_method'])) {
            $resolved = app(ResolvePaymentMethodAction::class)->execute(
                $validated['payment'] ?? null,
                $validated['payment_method'] ?? null,
            );
            $method = $resolved['paymentMethod'];
        } else {
            $method = $payment->payment_method;
        }

        $this->rejectWalletPaymentMethod($method->value);

        // Non-gateway methods (cash, pack, credit) cannot be retried through
        // a hosted checkout. Return the existing payment.
        if (! in_array($method, [PaymentMethod::Razorpay, PaymentMethod::Stripe, PaymentMethod::PayPal], true)) {
            return $this->success([
                'payment' => $this->formatPayment($payment->fresh()),
                'attempt' => null,
                'checkout_payload' => null,
            ]);
        }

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
