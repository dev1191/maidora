<?php

use App\Domain\Customer\Models\CustomerProfile;
use App\Domain\Identity\Actions\RequestOtpAction;
use App\Domain\Identity\Support\PermissionCatalog;
use App\Domain\Payment\Models\PaymentGateway;
use App\Domain\Worker\Models\WorkerProfile;
use App\Models\ApiCredential;
use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

test('demo mode blocks admin mutations and shares isDemo flag', function () {
    config()->set('app.is_demo', true);

    $admin = createStaffUser(PermissionCatalog::ROLE_OPERATIONS_MANAGER);

    $this->actingAs($admin)
        ->get(route('admin.dashboard'))
        ->assertOk()
        ->assertInertia(fn (Assert $page): Assert => $page
            ->where('isDemo', true));

    $this->actingAs($admin)
        ->post(route('admin.coupons.store'), [
            'code' => 'DEMO10',
            'name' => 'Demo Coupon',
        ])
        ->assertRedirect()
        ->assertSessionHas('error', 'Action disabled in demo mode.');

    $this->actingAs($admin)
        ->postJson(route('admin.coupons.store'), [])
        ->assertForbidden()
        ->assertJsonPath('message', 'Action disabled in demo mode.');
});

test('demo mode masks phone, email, and api credentials in admin responses', function () {
    config()->set('app.is_demo', true);

    $admin = createStaffUser(PermissionCatalog::ROLE_OPERATIONS_MANAGER);
    $finance = createStaffUser(PermissionCatalog::ROLE_FINANCE);

    $customerUser = User::factory()->create([
        'phone' => '+9779812345678',
        'email' => 'customer.real@example.com',
    ]);
    CustomerProfile::factory()->create([
        'user_id' => $customerUser->id,
        'display_name' => 'Real Customer',
    ]);

    $workerUser = User::factory()->create([
        'phone' => '+9779898765432',
        'email' => 'worker.real@example.com',
    ]);
    WorkerProfile::factory()->create([
        'user_id' => $workerUser->id,
        'display_name' => 'Real Worker',
    ]);

    PaymentGateway::query()->updateOrCreate(
        ['code' => 'stripe'],
        [
            'name' => 'Stripe',
            'driver' => 'stripe',
            'is_active' => true,
            'is_test_mode' => true,
            'sort_order' => 1,
            'credentials' => [
                'publishable_key' => 'pk_test_1234567890abcd',
                'secret_key' => 'sk_test_0987654321wxyz',
            ],
        ],
    );

    ApiCredential::query()->updateOrCreate(
        ['provider' => 'firebase'],
        [
            'name' => 'Firebase Cloud Messaging (FCM)',
            'is_active' => true,
            'credentials' => ['project_id' => 'maidora-prod-9999'],
            'meta' => [
                'project_id' => 'maidora-prod-9999',
                'client_email' => 'firebase-adminsdk@maidora-prod.iam.gserviceaccount.com',
            ],
        ],
    );

    $this->actingAs($admin)
        ->get(route('admin.customers.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page): Assert => $page
            ->where('customers.data.0.phone', '+977********78')
            ->where('customers.data.0.email', 'cu***@example.com'));

    $this->actingAs($admin)
        ->get(route('admin.workers.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page): Assert => $page
            ->where('workers.data.0.phone', '+977********32'));

    $this->actingAs($finance)
        ->get(route('admin.settings.edit'))
        ->assertOk()
        ->assertInertia(fn (Assert $page): Assert => $page
            ->where('paymentGateways.0.credentials.publishable_key.value', '')
            ->where('paymentGateways.0.credentials.publishable_key.masked', '••••••••abcd')
            ->where('paymentGateways.0.credentials.secret_key.masked', '••••••••wxyz')
            ->where('apiCredentials.0.meta.project_id', '••••••••9999')
            ->where('apiCredentials.0.meta.client_email', 'fi***@maidora-prod.iam.gserviceaccount.com'));
});

test('demo mode is disabled for super admins', function () {
    config()->set('app.is_demo', true);

    $this->actingAs(createStaffUser(PermissionCatalog::ROLE_SUPER_ADMIN));

    expect(is_demo())->toBeFalse();
});

test('demo mode uses fixed 123456 otp and returns demo_otp in otp request response', function () {
    config()->set('app.is_demo', true);

    $this->postJson(route('api.v1.auth.otp.request'), [
        'phone' => '+9779812345000',
        'purpose' => 'login',
    ])
        ->assertStatus(202)
        ->assertJsonPath('data.demo_otp', RequestOtpAction::DEMO_OTP_CODE);

    $this->postJson(route('api.v1.auth.otp.verify'), [
        'phone' => '+9779812345000',
        'code' => RequestOtpAction::DEMO_OTP_CODE,
        'purpose' => 'login',
        'app_type' => 'customer',
    ])
        ->assertOk()
        ->assertJsonPath('data.token_type', 'Bearer');
});
