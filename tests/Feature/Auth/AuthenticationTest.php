<?php

use App\Enums\UserStatus;
use App\Models\User;
use Illuminate\Support\Facades\RateLimiter;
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

    $response->assertRedirect(route('home'));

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
