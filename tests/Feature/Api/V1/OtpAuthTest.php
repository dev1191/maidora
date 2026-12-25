<?php

use App\Domain\Identity\Models\OtpChallenge;
use App\Domain\Notification\Contracts\OtpProvider;
use App\Enums\OtpChallengeStatus;
use App\Enums\OtpPurpose;
use App\Enums\UserStatus;
use App\Models\User;

function bindFakeOtpProvider(): object
{
    $spy = new class implements OtpProvider
    {
        public ?string $lastCode = null;

        public function providerKey(): string
        {
            return 'fake_sms';
        }

        public function dispatchOtp(string $phone, string $code, OtpPurpose $purpose): ?string
        {
            $this->lastCode = $code;

            return 'fake-ref-1';
        }
    };

    app()->instance(OtpProvider::class, $spy);

    return $spy;
}

test('customer can request and verify otp to receive a sanctum token', function () {
    $spy = bindFakeOtpProvider();

    $requestResponse = $this->postJson('/api/v1/auth/otp/request', [
        'phone' => '9800000010',
        'purpose' => 'login',
    ]);

    $requestResponse->assertStatus(202)
        ->assertJsonStructure([
            'data' => ['challenge_id', 'expires_at', 'resend_after_seconds'],
            'meta',
            'errors',
        ]);

    expect($spy->lastCode)->toBeString()->toHaveLength(6);

    $challenge = OtpChallenge::query()->findOrFail($requestResponse->json('data.challenge_id'));
    expect($challenge->phone)->toBe('+9779800000010');
    expect($challenge->code_hash)->not->toBe($spy->lastCode);

    $verifyResponse = $this->postJson('/api/v1/auth/otp/verify', [
        'phone' => '+9779800000010',
        'code' => $spy->lastCode,
        'purpose' => 'login',
        'app_type' => 'customer',
        'device_name' => 'pixel-8',
    ]);

    $verifyResponse->assertOk()
        ->assertJsonPath('data.is_new_user', true)
        ->assertJsonPath('data.token_type', 'Bearer')
        ->assertJsonPath('data.user.phone', '+9779800000010');

    $token = (string) $verifyResponse->json('data.token');
    expect($token)->not->toBeEmpty();
    expect($challenge->fresh()->status)->toBe(OtpChallengeStatus::Verified);

    $user = User::query()->where('phone', '+9779800000010')->first();
    expect($user)->not->toBeNull();
    expect($user->customerProfile)->not->toBeNull();

    $this->withToken($token)
        ->postJson('/api/v1/auth/logout')
        ->assertOk();

    expect($user->tokens()->count())->toBe(0);
});

test('otp resend enforces cooldown and invalid attempts lock the challenge', function () {
    $spy = bindFakeOtpProvider();

    $this->postJson('/api/v1/auth/otp/request', [
        'phone' => '+9779800000020',
    ])->assertStatus(202);

    $this->postJson('/api/v1/auth/otp/request', [
        'phone' => '+9779800000020',
    ])->assertUnprocessable()->assertJsonValidationErrors(['phone']);

    for ($i = 0; $i < 5; $i++) {
        $this->postJson('/api/v1/auth/otp/verify', [
            'phone' => '+9779800000020',
            'code' => '000000',
            'app_type' => 'customer',
        ])->assertUnprocessable();
    }

    $challenge = OtpChallenge::query()->where('phone', '+9779800000020')->latest('id')->first();
    expect($challenge->status)->toBe(OtpChallengeStatus::Locked);

    $this->postJson('/api/v1/auth/otp/verify', [
        'phone' => '+9779800000020',
        'code' => $spy->lastCode,
        'app_type' => 'customer',
    ])->assertUnprocessable();
});

test('blocked user cannot verify otp', function () {
    $spy = bindFakeOtpProvider();

    User::factory()->phoneOnly()->blocked()->create([
        'phone' => '+9779800000030',
    ]);

    $this->postJson('/api/v1/auth/otp/request', [
        'phone' => '+9779800000030',
    ])->assertStatus(202);

    $this->postJson('/api/v1/auth/otp/verify', [
        'phone' => '+9779800000030',
        'code' => $spy->lastCode,
        'app_type' => 'customer',
    ])->assertUnprocessable()->assertJsonValidationErrors(['phone']);
});

test('create admin console command creates active super admin safely', function () {
    $this->artisan('maidora:create-admin', [
        '--name' => 'Console Admin',
        '--email' => 'console-admin@maidora.local',
        '--phone' => '+9779800000098',
        '--password' => 'StrongPassword123!',
        '--role' => 'super_admin',
    ])->assertSuccessful();

    $admin = User::query()->where('email', 'console-admin@maidora.local')->first();

    expect($admin)->not->toBeNull();
    expect($admin->status)->toBe(UserStatus::Active);
    expect($admin->canAccessAdmin())->toBeTrue();
});

test('customer registration via OTP requires email', function () {
    $spy = bindFakeOtpProvider();

    $this->postJson('/api/v1/auth/otp/request', [
        'phone' => '+9779800000100',
        'purpose' => 'registration',
    ])->assertStatus(202);

    // Registration without email is rejected
    $this->postJson('/api/v1/auth/otp/verify', [
        'phone' => '+9779800000100',
        'code' => $spy->lastCode,
        'purpose' => 'registration',
        'app_type' => 'customer',
    ])
        ->assertUnprocessable()
        ->assertJsonValidationErrors(['email']);

    // Invalid email is rejected
    $this->postJson('/api/v1/auth/otp/request', [
        'phone' => '+9779800000101',
        'purpose' => 'registration',
    ])->assertStatus(202);

    $this->postJson('/api/v1/auth/otp/verify', [
        'phone' => '+9779800000101',
        'code' => $spy->lastCode,
        'purpose' => 'registration',
        'app_type' => 'customer',
        'email' => 'not-an-email',
    ])
        ->assertUnprocessable()
        ->assertJsonValidationErrors(['email']);

    // Valid email succeeds
    $this->postJson('/api/v1/auth/otp/request', [
        'phone' => '+9779800000102',
        'purpose' => 'registration',
    ])->assertStatus(202);

    $this->postJson('/api/v1/auth/otp/verify', [
        'phone' => '+9779800000102',
        'code' => $spy->lastCode,
        'purpose' => 'registration',
        'app_type' => 'customer',
        'email' => 'customer@example.com',
    ])
        ->assertOk()
        ->assertJsonPath('data.user.email', 'customer@example.com');

    $user = User::query()->where('phone', '+9779800000102')->first();
    expect($user->email)->toBe('customer@example.com');
});

test('login via OTP does not require email', function () {
    $spy = bindFakeOtpProvider();

    $this->postJson('/api/v1/auth/otp/request', [
        'phone' => '+9779800000103',
        'purpose' => 'login',
    ])->assertStatus(202);

    // Login without email should still work
    $this->postJson('/api/v1/auth/otp/verify', [
        'phone' => '+9779800000103',
        'code' => $spy->lastCode,
        'app_type' => 'customer',
        'purpose' => 'login',
    ])
        ->assertOk();
});
