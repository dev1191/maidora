<?php

use App\Domain\Booking\Models\Booking;
use App\Domain\Customer\Models\UserAddress;
use App\Domain\Identity\Support\PermissionCatalog;
use App\Domain\Payment\Actions\CreditCustomerWalletAction;
use App\Domain\Payment\Actions\DebitCustomerWalletAction;
use App\Domain\Payment\Actions\RecordCashCollectionAction;
use App\Domain\Payment\Jobs\ReconcilePaymentJob;
use App\Domain\Payment\Models\CustomerWallet;
use App\Domain\Payment\Models\LedgerEntry;
use App\Domain\Payment\Models\Payment;
use App\Domain\Payment\Models\PaymentGateway;
use App\Domain\Payment\Models\Refund;
use App\Domain\Payment\Models\WebhookEvent;
use App\Domain\Worker\Models\WorkerProfile;
use App\Domain\Zone\Models\ServiceZone;
use App\Enums\BookingStatus;
use App\Enums\PaymentMethod;
use App\Enums\PaymentStatus;
use App\Enums\RefundDestination;
use App\Enums\RefundStatus;
use App\Enums\UserStatus;
use App\Models\User;
use Illuminate\Support\Facades\Queue;
use Illuminate\Validation\ValidationException;
use Laravel\Sanctum\Sanctum;

function makePhase6Booking(BookingStatus $status = BookingStatus::Searching): array
{
    $zone = ServiceZone::factory()->create([
        'code' => 'P6-'.fake()->unique()->numberBetween(100, 999),
    ]);

    $customer = User::factory()->create(['status' => UserStatus::Active]);
    $address = UserAddress::factory()->create([
        'user_id' => $customer->id,
        'zone_id' => $zone->id,
    ]);

    $booking = Booking::query()->create([
        'booking_number' => 'BK-P6-'.fake()->unique()->numberBetween(1000, 9999),
        'customer_id' => $customer->id,
        'address_id' => $address->id,
        'zone_id' => $zone->id,
        'booking_type' => 'instant',
        'status' => $status,
        'scheduled_start_at' => now()->addMinutes(20),
        'scheduled_end_at' => now()->addMinutes(80),
        'duration_minutes' => 60,
        'subtotal' => 500,
        'discount_amount' => 0,
        'tax_amount' => 0,
        'platform_fee' => 0,
        'total_amount' => 500,
        'currency' => 'NPR',
        'pricing_snapshot' => ['subtotal' => 500, 'total' => 500],
        'address_snapshot' => ['line_1' => '123 Test St'],
    ]);

    return compact('zone', 'customer', 'booking');
}

it('deduplicates webhooks and never double-captures or double-credits ledger', function () {
    Queue::fake();

    $ctx = makePhase6Booking(BookingStatus::Searching);

    PaymentGateway::query()->create([
        'code' => 'razorpay',
        'name' => 'Razorpay',
        'driver' => 'razorpay',
        'is_active' => true,
        'is_test_mode' => true,
        'credentials' => ['webhook_secret' => 'whsec_test_123'],
        'sort_order' => 1,
    ]);

    Sanctum::actingAs($ctx['customer']);

    $checkoutResponse = $this->postJson('/api/v1/payments/checkout', [
        'booking_id' => $ctx['booking']->id,
        'payment_method' => PaymentMethod::Razorpay->value,
        'idempotency_key' => 'checkout-key-1',
    ])
        ->assertCreated()
        ->assertJsonStructure(['data' => ['checkout_payload' => ['expires_at']]]);

    $paymentRef = $checkoutResponse->json('data.payment.payment_reference');
    $paymentId = $checkoutResponse->json('data.payment.id');

    $payload = [
        'event_id' => 'evt_12345',
        'event_type' => 'payment.captured',
        'payment_reference' => $paymentRef,
        'provider_payment_id' => 'pay_rzp_999',
    ];
    $raw = json_encode($payload, JSON_THROW_ON_ERROR);
    $signature = hash_hmac('sha256', $raw, 'whsec_test_123');

    $this->postJson('/api/v1/payments/webhooks/razorpay', $payload, [
        'X-Webhook-Signature' => $signature,
    ])->assertStatus(202)
        ->assertJsonPath('data.deduplicated', false);

    // Duplicate webhook with same provider + event_id
    $this->postJson('/api/v1/payments/webhooks/razorpay', $payload, [
        'X-Webhook-Signature' => $signature,
    ])->assertOk()
        ->assertJsonPath('data.deduplicated', true);

    Queue::assertPushed(ReconcilePaymentJob::class, 1);
    expect(WebhookEvent::query()->count())->toBe(1);

    // Run job twice to verify idempotent capture and ledger entry
    $event = WebhookEvent::query()->firstOrFail();
    app()->call([new ReconcilePaymentJob($event->id), 'handle']);
    app()->call([new ReconcilePaymentJob($event->id), 'handle']);

    $payment = Payment::query()->findOrFail($paymentId);
    expect($payment->status)->toBe(PaymentStatus::Paid)
        ->and($payment->provider_payment_id)->toBe('pay_rzp_999')
        ->and($ctx['booking']->fresh()->status)->toBe(BookingStatus::Searching) // Decoupled from BookingStatus
        ->and(LedgerEntry::query()->where('payment_id', $payment->id)->count())->toBe(1);
});

it('prevents negative wallet balance under sequential or repeated debits and blocks frozen wallets', function () {
    $customer = User::factory()->create(['status' => UserStatus::Active]);

    app(CreditCustomerWalletAction::class)->execute(
        customer: $customer,
        amount: 300.00,
        sourceType: 'topup',
        description: 'Initial balance',
    );

    $debitAction = app(DebitCustomerWalletAction::class);

    $debitAction->execute(
        customer: $customer,
        amount: 200.00,
        sourceType: 'booking',
        description: 'First debit',
        idempotencyKey: 'debit-1',
    );

    // Idempotent retry of same key returns existing tx without double-debiting
    $debitAction->execute(
        customer: $customer,
        amount: 200.00,
        sourceType: 'booking',
        description: 'First debit',
        idempotencyKey: 'debit-1',
    );

    $wallet = CustomerWallet::query()->where('customer_id', $customer->id)->firstOrFail();
    expect((float) $wallet->balance)->toBe(100.0);

    expect(fn () => $debitAction->execute(
        customer: $customer,
        amount: 150.00,
        sourceType: 'booking',
        description: 'Overdraft attempt',
    ))->toThrow(ValidationException::class);

    expect((float) $wallet->fresh()->balance)->toBe(100.0);

    // Frozen wallet blocks debit
    $wallet->update(['is_frozen' => true, 'frozen_reason' => 'Fraud review', 'frozen_at' => now()]);

    expect(fn () => $debitAction->execute(
        customer: $customer,
        amount: 50.00,
        sourceType: 'booking',
        description: 'Debit while frozen',
    ))->toThrow(ValidationException::class);
});

it('routes refunds to customer wallet or original payment method and records cash collections', function () {
    $ctx = makePhase6Booking(BookingStatus::Completed);
    $workerUser = User::factory()->create(['status' => UserStatus::Active]);
    $worker = WorkerProfile::factory()->create(['user_id' => $workerUser->id, 'home_zone_id' => $ctx['zone']->id]);

    // Cash collection keeps BookingStatus unchanged and marks PaymentStatus Paid
    $cash = app(RecordCashCollectionAction::class)->execute(
        booking: $ctx['booking'],
        worker: $worker,
        collectedAmount: 500.00,
    );

    expect($cash->payment->status)->toBe(PaymentStatus::Paid)
        ->and($ctx['booking']->fresh()->status)->toBe(BookingStatus::Completed);

    // Admin creates & approves refund to customer_wallet
    $finance = createStaffUser(PermissionCatalog::ROLE_FINANCE);

    $this->actingAs($finance)
        ->post('/admin/refunds', [
            'payment_id' => $cash->payment_id,
            'amount' => 200.00,
            'destination' => RefundDestination::CustomerWallet->value,
            'reason' => 'Service delay goodwill credit',
        ])
        ->assertRedirect();

    $refund = Refund::query()->latest('id')->firstOrFail();

    $this->actingAs($finance)
        ->post("/admin/refunds/{$refund->id}/approve")
        ->assertRedirect();

    expect($refund->fresh()->status)->toBe(RefundStatus::Processed)
        ->and($cash->payment->fresh()->status)->toBe(PaymentStatus::PartiallyRefunded)
        ->and((float) CustomerWallet::query()->where('customer_id', $ctx['customer']->id)->firstOrFail()->balance)->toBe(200.0);

    // Admin pages render cleanly for Finance role
    $this->actingAs($finance)->get('/admin/payments')->assertOk();
    $this->actingAs($finance)->get('/admin/refunds')->assertOk();
    $this->actingAs($finance)->get('/admin/wallets')->assertOk();
});
