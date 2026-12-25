<?php

use App\Domain\Booking\Models\Booking;
use App\Domain\Catalog\Models\PricingRule;
use App\Domain\Catalog\Models\Service;
use App\Domain\Catalog\Models\ServiceCategory;
use App\Domain\Catalog\Models\ServicePackage;
use App\Domain\Catalog\Models\ZoneServiceRule;
use App\Domain\Customer\Models\UserAddress;
use App\Domain\Payment\Actions\CapturePaymentAction;
use App\Domain\Payment\Contracts\PaymentGatewayAdapter;
use App\Domain\Payment\Drivers\PayPalGatewayAdapter;
use App\Domain\Payment\Jobs\ReconcilePaymentJob;
use App\Domain\Payment\Models\Payment;
use App\Domain\Payment\Models\WebhookEvent;
use App\Domain\Payment\Services\GatewayAdapterResolver;
use App\Domain\Zone\Models\ServiceZone;
use App\Enums\PaymentStatus;
use App\Enums\WebhookEventStatus;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;
use Laravel\Sanctum\Sanctum;

function packPurchaseServicePackId(int $price = 99): int
{
    return DB::table('service_packs')->insertGetId([
        'name' => 'Starter Pack',
        'visit_count' => 3,
        'duration_minutes' => 60,
        'validity_days' => 30,
        'price' => $price,
        'original_price' => 897,
        'is_active' => true,
        'created_at' => now(),
        'updated_at' => now(),
    ]);
}

it('creates a pending payment for a gateway pack purchase and activates the pack on capture', function (): void {
    $customer = User::factory()->create();
    $packId = packPurchaseServicePackId();
    Sanctum::actingAs($customer);

    $response = $this->postJson("/api/v1/packs/{$packId}/purchase", [
        'payment_method' => 'razorpay',
    ])->assertCreated()
        ->assertJsonPath('data.status', 'pending_payment')
        ->assertJsonPath('data.payment_status', 'pending');

    $payment = Payment::query()->findOrFail($response->json('data.payment_id'));

    expect($payment->booking_id)->toBeNull()
        ->and((float) $payment->amount)->toBe(99.0)
        ->and($payment->metadata['customer_pack_id'])->toBe($response->json('data.customer_pack_id'))
        ->and($payment->attempts()->whereNotNull('provider_order_id')->exists())->toBeTrue();

    app(CapturePaymentAction::class)->execute($payment);

    $pack = DB::table('customer_packs')->where('id', $response->json('data.customer_pack_id'))->first();

    expect($pack->status)->toBe('active')
        ->and(now()->lt($pack->expires_at))
        ->and(now()->addDays(29)->lt($pack->expires_at))->toBeTrue();
});

it('creates a pending paypal payment for a pack purchase and activates the pack on capture', function (): void {
    app()->bind(GatewayAdapterResolver::class, function (): GatewayAdapterResolver {
        return new class extends GatewayAdapterResolver
        {
            public function resolve(string $provider): PaymentGatewayAdapter
            {
                if (strtolower($provider) === 'paypal') {
                    return new class extends PayPalGatewayAdapter
                    {
                        public function createCheckout(Payment $payment): array
                        {
                            return [
                                'provider_order_id' => 'ORDER-PAYPAL-PACK-1',
                                'checkout_payload' => [
                                    'provider' => 'paypal',
                                    'order_id' => 'ORDER-PAYPAL-PACK-1',
                                    'checkout_url' => 'https://paypal.example/approve/ORDER-PAYPAL-PACK-1',
                                ],
                            ];
                        }
                    };
                }

                return parent::resolve($provider);
            }
        };
    });

    $customer = User::factory()->create();
    $packId = packPurchaseServicePackId();
    Sanctum::actingAs($customer);

    $response = $this->postJson("/api/v1/packs/{$packId}/purchase", [
        'payment_method' => 'paypal',
    ])->assertCreated()
        ->assertJsonPath('data.status', 'pending_payment')
        ->assertJsonPath('data.payment_method', 'paypal')
        ->assertJsonPath('data.payment_status', 'pending')
        ->assertJsonPath('data.checkout_payload.order_id', 'ORDER-PAYPAL-PACK-1');

    $payment = Payment::query()->findOrFail($response->json('data.payment_id'));

    expect($payment->booking_id)->toBeNull()
        ->and($payment->provider)->toBe('paypal')
        ->and($payment->payment_method->value)->toBe('paypal')
        ->and($payment->attempts()->where('provider_order_id', 'ORDER-PAYPAL-PACK-1')->exists())->toBeTrue();

    app(CapturePaymentAction::class)->execute($payment);

    expect(DB::table('customer_packs')->where('id', $response->json('data.customer_pack_id'))->value('status'))->toBe('active');
});

it('creates a pending cash payment for a pack purchase that stays inactive until captured', function (): void {
    $customer = User::factory()->create();
    $packId = packPurchaseServicePackId();
    Sanctum::actingAs($customer);

    $response = $this->postJson("/api/v1/packs/{$packId}/purchase", [
        'payment_method' => 'cash',
    ])->assertCreated()
        ->assertJsonPath('data.status', 'pending_payment');

    $payment = Payment::query()->findOrFail($response->json('data.payment_id'));

    expect($payment->payment_method->value)->toBe('cash')
        ->and($payment->status)->toBe(PaymentStatus::Pending)
        ->and($payment->attempts()->exists())->toBeFalse()
        ->and(DB::table('customer_packs')->where('id', $response->json('data.customer_pack_id'))->value('status'))->toBe('pending_payment');

    app(CapturePaymentAction::class)->execute($payment);

    expect(DB::table('customer_packs')->where('id', $response->json('data.customer_pack_id'))->value('status'))->toBe('active');
});

it('reuses an existing pending full-amount payment instead of creating a duplicate checkout', function (): void {
    $customer = User::factory()->create();
    $booking = Booking::factory()->create([
        'customer_id' => $customer->id,
        'total_amount' => '500.00',
        'currency' => 'NPR',
    ]);
    Sanctum::actingAs($customer);

    $first = $this->postJson('/api/v1/payments/checkout', [
        'booking_id' => $booking->id,
        'payment' => ['method' => 'online', 'gateway' => 'razorpay'],
        'idempotency_key' => 'checkout-first',
    ])->assertCreated();

    $second = $this->postJson('/api/v1/payments/checkout', [
        'booking_id' => $booking->id,
        'payment' => ['method' => 'online', 'gateway' => 'razorpay'],
        'idempotency_key' => 'checkout-second-different-key',
    ])->assertCreated();

    expect($second->json('data.payment.id'))->toBe($first->json('data.payment.id'))
        ->and(Payment::query()->where('booking_id', $booking->id)->count())->toBe(1);

    // Tips use an explicit amount and may still create their own payment.
    $this->postJson("/api/v1/bookings/{$booking->id}/tip", [
        'tip' => ['amount_minor' => 50, 'currency' => 'NPR'],
        'payment' => ['method' => 'online', 'gateway' => 'razorpay'],
    ])->assertCreated();

    expect(Payment::query()->where('booking_id', $booking->id)->count())->toBe(2);
});

it('rejects webhook capture when the provider amount does not match the payment', function (): void {
    $customer = User::factory()->create();
    $booking = Booking::factory()->create(['customer_id' => $customer->id]);
    $payment = Payment::query()->create([
        'booking_id' => $booking->id,
        'customer_id' => $customer->id,
        'payment_reference' => 'PAY-AMOUNT-MISMATCH',
        'payment_method' => 'razorpay',
        'provider' => 'razorpay',
        'amount' => '715.00',
        'refunded_amount' => '0.00',
        'currency' => 'NPR',
        'status' => PaymentStatus::Pending,
    ]);

    $event = WebhookEvent::query()->create([
        'provider' => 'razorpay',
        'provider_event_id' => 'evt_amount_mismatch',
        'event_type' => 'payment.captured',
        'signature_valid' => true,
        'status' => WebhookEventStatus::Pending,
        'payload' => [
            'payment_reference' => 'PAY-AMOUNT-MISMATCH',
            'provider_payment_id' => 'pay_mismatch',
            'amount' => 1.00,
            'currency' => 'NPR',
        ],
    ]);

    expect(fn () => app()->call([new ReconcilePaymentJob($event->id), 'handle']))
        ->toThrow(ValidationException::class);

    expect($payment->fresh()->status)->toBe(PaymentStatus::Pending);
});

it('captures a stripe-shaped webhook when amount_total and currency match', function (): void {
    $customer = User::factory()->create();
    $booking = Booking::factory()->create(['customer_id' => $customer->id]);
    $payment = Payment::query()->create([
        'booking_id' => $booking->id,
        'customer_id' => $customer->id,
        'payment_reference' => 'PAY-STRIPE-SHAPE',
        'payment_method' => 'stripe',
        'provider' => 'stripe',
        'amount' => '715.00',
        'refunded_amount' => '0.00',
        'currency' => 'NPR',
        'status' => PaymentStatus::Pending,
    ]);

    $event = WebhookEvent::query()->create([
        'provider' => 'stripe',
        'provider_event_id' => 'evt_stripe_shape',
        'event_type' => 'payment_intent.succeeded',
        'signature_valid' => true,
        'status' => WebhookEventStatus::Pending,
        'payload' => [
            'payment_reference' => 'PAY-STRIPE-SHAPE',
            'provider_payment_id' => 'pi_stripe_shape',
            'data' => [
                'object' => [
                    'amount_total' => 71500,
                    'currency' => 'npr',
                ],
            ],
        ],
    ]);

    app()->call([new ReconcilePaymentJob($event->id), 'handle']);

    expect($payment->fresh()->status)->toBe(PaymentStatus::Paid);
});

/**
 * Build a quote scenario: package 500 + 10% zone modifier = 550 subtotal,
 * tax at the given rate, platform fee 0. Total without pack = 550 + tax.
 *
 * @return array{customer: User, address: UserAddress, package: ServicePackage, customer_pack_id: int}
 */
function packQuoteContext(string $taxRatePercent): array
{
    $zone = ServiceZone::factory()->create([
        'center_latitude' => 27.7172000,
        'center_longitude' => 85.3240000,
        'dispatch_radius_km' => 6.00,
        'active' => true,
    ]);

    $category = ServiceCategory::factory()->create(['active' => true]);
    $service = Service::factory()->create(['category_id' => $category->id, 'active' => true]);
    $package = ServicePackage::factory()->create([
        'service_id' => $service->id,
        'duration_minutes' => 60,
        'base_price' => '500.00',
        'currency' => 'NPR',
        'active' => true,
    ]);

    ZoneServiceRule::query()->create([
        'zone_id' => $zone->id,
        'service_id' => $service->id,
        'active' => true,
        'min_notice_minutes' => 60,
        'instant_enabled' => true,
        'scheduled_enabled' => false,
    ]);

    PricingRule::factory()->create([
        'zone_id' => $zone->id,
        'service_id' => $service->id,
        'modifier_type' => 'percentage',
        'modifier_value' => '10.00',
        'tax_rate_percent' => $taxRatePercent,
        'platform_fee_amount' => '0.00',
        'policy_version' => 'v2',
        'effective_from' => now()->subHour(),
        'effective_until' => now()->addDay(),
        'active' => true,
    ]);

    $customer = User::factory()->phoneOnly()->create();
    $address = UserAddress::factory()->create([
        'user_id' => $customer->id,
        'zone_id' => $zone->id,
        'latitude' => 27.7180,
        'longitude' => 85.3250,
    ]);

    $servicePackId = packPurchaseServicePackId();
    $customerPackId = DB::table('customer_packs')->insertGetId([
        'customer_id' => $customer->id,
        'service_pack_id' => $servicePackId,
        'remaining_visits' => 3,
        'expires_at' => now()->addDays(30),
        'status' => 'active',
        'created_at' => now(),
        'updated_at' => now(),
    ]);

    return [
        'customer' => $customer,
        'address' => $address,
        'package' => $package,
        'customer_pack_id' => $customerPackId,
    ];
}

it('shows only the remaining charges as total when a pack is applied to a quote', function (): void {
    $ctx = packQuoteContext('10.00');
    Sanctum::actingAs($ctx['customer']);

    // Quote total without pack would be 550 + 10% tax (55) = 605.
    $this->postJson('/api/v1/bookings/quote', [
        'address_id' => $ctx['address']->id,
        'booking_type' => 'instant',
        'service_package_id' => $ctx['package']->id,
        'customer_pack_id' => $ctx['customer_pack_id'],
    ])->assertCreated()
        ->assertJsonPath('data.pack_applied', true)
        ->assertJsonPath('data.subtotal', 0)
        ->assertJsonPath('data.total', 55);
});

it('charges only the remaining amount on a pack booking and marks it paid when nothing remains', function (): void {
    $ctx = packQuoteContext('0.00');
    Sanctum::actingAs($ctx['customer']);

    $quote = $this->postJson('/api/v1/bookings/quote', [
        'address_id' => $ctx['address']->id,
        'booking_type' => 'instant',
        'service_package_id' => $ctx['package']->id,
        'customer_pack_id' => $ctx['customer_pack_id'],
    ])->assertCreated()
        ->assertJsonPath('data.total', 0)
        ->assertJsonPath('data.pack_applied', true);

    $booking = $this->postJson('/api/v1/bookings', [
        'quote_id' => $quote->json('data.quote_id'),
        'customer_pack_id' => $ctx['customer_pack_id'],
    ])->assertCreated();

    expect((float) $booking->json('data.total_amount'))->toBe(0.0)
        ->and($booking->json('data.payment_status'))->toBe('paid')
        ->and(DB::table('customer_packs')->where('id', $ctx['customer_pack_id'])->value('remaining_visits'))->toBe(2);
});
