<?php

use App\Domain\Identity\Support\PermissionCatalog;
use App\Enums\UserStatus;
use App\Models\User;
use Database\Seeders\DatabaseSeeder;
use Database\Seeders\DemoLoginSeeder;
use Database\Seeders\RoleAndPermissionSeeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\RateLimiter;
use Inertia\Testing\AssertableInertia as Assert;
use Laravel\Fortify\Features;

test('admin login screen can be rendered', function () {
    $response = $this->get(route('login'));

    $response->assertOk();
    expect(route('login', absolute: false))->toBe('/admin/login');
});

test('staff users can authenticate using the admin login screen', function () {
    $user = createStaffUser();

    $response = $this->post(route('login.store'), [
        'email' => $user->email,
        'password' => 'password',
    ]);

    $this->assertAuthenticatedAs($user);
    $response->assertRedirect(route('admin.dashboard', absolute: false));
});

test('configured role demo users are seeded and can log in', function () {
    config()->set('app.is_demo', true);
    $accounts = [
        'operations_manager' => ['email' => 'ops@example.com', 'password' => 'ops-demo-password'],
        'dispatcher' => ['email' => 'dispatcher@example.com', 'password' => 'dispatcher-demo-password'],
        'worker_verifier' => ['email' => 'verifier@example.com', 'password' => 'verifier-demo-password'],
        'support_agent' => ['email' => 'support@example.com', 'password' => 'support-demo-password'],
        'finance' => ['email' => 'finance@example.com', 'password' => 'finance-demo-password'],
        'catalog_manager' => ['email' => 'catalog@example.com', 'password' => 'catalog-demo-password'],
    ];
    config()->set('app.demo_login.accounts', $accounts);

    app(DatabaseSeeder::class)->run();

    foreach ($accounts as $role => $credentials) {
        $user = User::query()->where('email', $credentials['email'])->firstOrFail();
        expect($user->hasRole($role))->toBeTrue();
    }

    $user = User::query()->where('email', 'support@example.com')->firstOrFail();

    $this->post(route('login.store'), [
        'email' => 'support@example.com',
        'password' => 'support-demo-password',
    ]);

    $this->assertAuthenticatedAs($user);
    expect(is_demo())->toBeTrue();
});

test('demo users are not seeded when demo mode is disabled', function () {
    config()->set('app.is_demo', false);
    config()->set('app.demo_login.accounts', [
        'support_agent' => ['email' => 'demo@example.com', 'password' => 'public-demo-password'],
    ]);

    app(RoleAndPermissionSeeder::class)->run();
    app(DemoLoginSeeder::class)->run();

    $this->assertDatabaseMissing('users', ['email' => 'demo@example.com']);
});

test('demo seeding rejects incomplete credentials', function () {
    config()->set('app.is_demo', true);
    config()->set('app.demo_login.accounts', [
        'support_agent' => ['email' => 'demo@example.com', 'password' => ''],
    ]);

    app(RoleAndPermissionSeeder::class)->run();

    expect(fn () => app(DemoLoginSeeder::class)->run())
        ->toThrow(
            LogicException::class,
            'Configure a valid DEMO_LOGIN_SUPPORT_AGENT_EMAIL and non-empty DEMO_LOGIN_SUPPORT_AGENT_PASSWORD.',
        );
});

test('demo credentials are rendered only when demo mode is enabled', function () {
    config()->set('app.is_demo', true);
    config()->set('app.demo_login.accounts', [
        'dispatcher' => ['email' => 'dispatcher@example.com', 'password' => 'dispatcher-demo-password'],
    ]);

    $this->get(route('login'))
        ->assertOk()
        ->assertInertia(fn (Assert $page): Assert => $page
            ->where('demoAccounts.0.role', 'dispatcher')
            ->where('demoAccounts.0.label', 'Dispatcher')
            ->where('demoAccounts.0.email', 'dispatcher@example.com')
            ->where('demoAccounts.0.password', 'dispatcher-demo-password'));
});

test('demo login credentials are not exposed outside demo mode', function () {
    config()->set('app.is_demo', false);
    config()->set('app.demo_login.accounts', [
        'support_agent' => ['email' => 'demo@example.com', 'password' => 'public-demo-password'],
    ]);

    $this->get(route('login'))
        ->assertOk()
        ->assertInertia(fn (Assert $page): Assert => $page
            ->where('demoAccounts', []));
});

test('demo seeding does not modify a super admin account', function () {
    config()->set('app.is_demo', true);
    config()->set('app.demo_login.accounts', [
        'support_agent' => ['email' => 'admin@example.com', 'password' => 'public-demo-password'],
    ]);

    $admin = createStaffUser(attributes: [
        'email' => 'admin@example.com',
        'password' => Hash::make('original-password'),
    ]);

    expect(fn () => app(DemoLoginSeeder::class)->run())
        ->toThrow(LogicException::class, 'The demo login account cannot use the super_admin role.');

    expect($admin->fresh()->hasRole(PermissionCatalog::ROLE_SUPER_ADMIN))->toBeTrue();
    expect(Hash::check('original-password', $admin->fresh()->password))->toBeTrue();
});

test('non-staff customer or worker users cannot authenticate via admin login', function () {
    $customer = User::factory()->create();

    $this->post(route('login.store'), [
        'email' => $customer->email,
        'password' => 'password',
    ]);

    $this->assertGuest();
});

test('blocked staff users cannot authenticate via admin login', function () {
    $staff = createStaffUser(attributes: ['status' => UserStatus::Blocked]);

    $this->post(route('login.store'), [
        'email' => $staff->email,
        'password' => 'password',
    ]);

    $this->assertGuest();
});

test('users with two factor enabled are redirected to two factor challenge', function () {
    $this->skipUnlessFortifyHas(Features::twoFactorAuthentication());

    Features::twoFactorAuthentication([
        'confirm' => true,
        'confirmPassword' => true,
    ]);

    $user = createStaffUser(attributes: [
        'two_factor_secret' => encrypt('secret'),
        'two_factor_recovery_codes' => encrypt(json_encode(['recovery-code-1'])),
        'two_factor_confirmed_at' => now(),
    ]);

    $response = $this->post(route('login'), [
        'email' => $user->email,
        'password' => 'password',
    ]);

    $response->assertRedirect(route('two-factor.login'));
    $response->assertSessionHas('login.id', $user->id);
    $this->assertGuest();
});

test('users can not authenticate with invalid password', function () {
    $user = createStaffUser();

    $this->post(route('login.store'), [
        'email' => $user->email,
        'password' => 'wrong-password',
    ]);

    $this->assertGuest();
});

test('users can logout', function () {
    $user = createStaffUser();

    $response = $this->actingAs($user)->post(route('logout'));

    $response->assertRedirect(route('login'));

    $this->assertGuest();
});

test('users are rate limited', function () {
    $user = createStaffUser();

    RateLimiter::increment(md5('login'.implode('|', [$user->email, '127.0.0.1'])), amount: 5);

    $response = $this->post(route('login.store'), [
        'email' => $user->email,
        'password' => 'wrong-password',
    ]);

    $response->assertTooManyRequests();
});
