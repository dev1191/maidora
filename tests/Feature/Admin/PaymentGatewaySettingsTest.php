<?php

use App\Domain\Identity\Support\PermissionCatalog;
use App\Domain\Payment\Models\PaymentGateway;
use Database\Seeders\PaymentGatewaySeeder;
use Inertia\Testing\AssertableInertia as Assert;

test('super admin can view and update payment gateways while masking and preserving secrets', function () {
    $this->seed(PaymentGatewaySeeder::class);

    $admin = createStaffUser(PermissionCatalog::ROLE_SUPER_ADMIN);

    $this->actingAs($admin)
        ->get(route('admin.settings.edit'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('admin/settings/index')
            ->has('paymentGateways', 3)
            ->where('paymentGateways.0.code', 'razorpay')
            ->where('paymentGateways.1.code', 'stripe')
        );

    $this->actingAs($admin)
        ->put(route('admin.settings.payment-gateways.update', 'razorpay'), [
            'is_active' => true,
            'is_test_mode' => true,
            'sort_order' => 1,
            'credentials' => [
                'key_id' => 'rzp_test_123456',
                'key_secret' => 'rzp_secret_9999',
                'webhook_secret' => 'whsec_rzp_8888',
            ],
        ])
        ->assertRedirect()
        ->assertSessionHasNoErrors();

    $razorpay = PaymentGateway::query()->where('code', 'razorpay')->firstOrFail();

    expect($razorpay->is_active)->toBeTrue();
    expect($razorpay->credentials)->toMatchArray([
        'key_id' => 'rzp_test_123456',
        'key_secret' => 'rzp_secret_9999',
        'webhook_secret' => 'whsec_rzp_8888',
    ]);

    // Update without resending secrets: existing secrets must be preserved and never exposed raw.
    $this->actingAs($admin)
        ->put(route('admin.settings.payment-gateways.update', 'razorpay'), [
            'is_active' => true,
            'is_test_mode' => false,
            'sort_order' => 1,
            'credentials' => [
                'key_id' => 'rzp_live_654321',
                'key_secret' => '',
                'webhook_secret' => '',
            ],
        ])
        ->assertRedirect()
        ->assertSessionHasNoErrors();

    $razorpay->refresh();

    expect($razorpay->is_test_mode)->toBeFalse();
    expect($razorpay->credentials)->toMatchArray([
        'key_id' => 'rzp_live_654321',
        'key_secret' => 'rzp_secret_9999',
        'webhook_secret' => 'whsec_rzp_8888',
    ]);

    $this->actingAs($admin)
        ->get(route('admin.settings.edit'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->where('paymentGateways.0.credentials.key_id.value', 'rzp_live_654321')
            ->where('paymentGateways.0.credentials.key_secret.value', '')
            ->where('paymentGateways.0.credentials.key_secret.has_value', true)
            ->where('paymentGateways.0.credentials.key_secret.masked', '•••••••••••9999')
        );
});

test('staff without settings permission cannot update payment gateways', function () {
    $this->seed(PaymentGatewaySeeder::class);

    $dispatcher = createStaffUser(PermissionCatalog::ROLE_DISPATCHER);

    $this->actingAs($dispatcher)
        ->put(route('admin.settings.payment-gateways.update', 'stripe'), [
            'is_active' => true,
            'is_test_mode' => true,
            'sort_order' => 2,
        ])
        ->assertForbidden();
});
