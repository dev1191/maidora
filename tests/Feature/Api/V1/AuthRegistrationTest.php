<?php

use App\Domain\Customer\Models\Referral;
use App\Domain\Customer\Models\ReferralCode;
use App\Domain\Zone\Models\ServiceZone;
use App\Enums\ReferralStatus;
use App\Enums\UserStatus;
use App\Enums\WorkerApprovalStatus;
use App\Models\User;

test('customer can register via api with optional referral code and receives bearer token', function () {
    $referrer = User::factory()->create();
    $referrerCode = ReferralCode::query()->create([
        'user_id' => $referrer->id,
        'code' => 'FRIEND100',
        'total_referrals' => 0,
        'total_reward_earned' => 0,
        'is_active' => true,
    ]);

    $response = $this->postJson(route('api.v1.auth.register.customer'), [
        'name' => 'Aarav Sharma',
        'phone' => '+9779811112222',
        'email' => 'aarav@example.com',
        'password' => 'SecretPass123!',
        'referral_code' => 'friend100',
        'device_name' => 'flutter-ios',
    ]);

    $response->assertCreated()
        ->assertJsonPath('data.token_type', 'Bearer')
        ->assertJsonPath('data.user.name', 'Aarav Sharma')
        ->assertJsonPath('data.user.email', 'aarav@example.com');

    expect($response->json('data.token'))->toBeString()->not->toBeEmpty();

    $customer = User::query()->where('email', 'aarav@example.com')->firstOrFail();

    expect($customer->status)->toBe(UserStatus::Active)
        ->and($customer->customerProfile)->not->toBeNull()
        ->and($referrerCode->fresh()->total_referrals)->toBe(1);

    $referral = Referral::query()->where('referred_user_id', $customer->id)->firstOrFail();
    expect($referral->referrer_user_id)->toBe($referrer->id)
        ->and($referral->status)->toBe(ReferralStatus::Pending);
});

test('customer registration requires email', function () {
    $this->postJson(route('api.v1.auth.register.customer'), [
        'name' => 'Emailless Customer',
        'phone' => '+9779800000123',
    ])
        ->assertUnprocessable()
        ->assertJsonValidationErrors(['email']);
});

test('worker can register via api and receives worker profile and bearer token', function () {
    $zone = ServiceZone::factory()->create(['active' => true]);

    $response = $this->postJson(route('api.v1.auth.register.worker'), [
        'name' => 'Sita Thapa',
        'display_name' => 'Sita T.',
        'phone' => '+9779822223333',
        'email' => 'sita.worker@example.com',
        'home_zone_id' => $zone->id,
        'device_name' => 'flutter-android',
    ]);

    $response->assertCreated()
        ->assertJsonPath('data.token_type', 'Bearer')
        ->assertJsonPath('data.user.name', 'Sita T.');

    $workerUser = User::query()->where('email', 'sita.worker@example.com')->firstOrFail();

    expect($workerUser->workerProfile)->not->toBeNull()
        ->and($workerUser->workerProfile->display_name)->toBe('Sita T.')
        ->and($workerUser->workerProfile->home_zone_id)->toBe($zone->id)
        ->and($workerUser->workerProfile->approval_status)->toBe(WorkerApprovalStatus::Pending);
});

test('duplicate normalized phone cannot register twice', function () {
    User::factory()->create(['phone' => '+9779833334444']);

    $this->postJson(route('api.v1.auth.register.customer'), [
        'name' => 'Duplicate User',
        'phone' => '+977 9833334444',
        'email' => 'duplicate@example.com',
    ])
        ->assertUnprocessable()
        ->assertJsonValidationErrors(['phone']);
});
