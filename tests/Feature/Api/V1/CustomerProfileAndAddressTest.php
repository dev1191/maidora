<?php

use App\Domain\Customer\Models\UserAddress;
use App\Models\User;
use Laravel\Sanctum\Sanctum;

test('authenticated api user can read and update profile', function () {
    $user = User::factory()->phoneOnly()->create([
        'phone' => '+9779800000040',
    ]);

    Sanctum::actingAs($user);

    $this->getJson('/api/v1/me')
        ->assertOk()
        ->assertJsonPath('data.phone', '+9779800000040');

    $this->patchJson('/api/v1/me', [
        'name' => 'Sita Rai',
        'display_name' => 'Sita',
        'preferences' => ['language' => 'en'],
        'locale' => 'hi',
    ])
        ->assertOk()
        ->assertJsonPath('data.name', 'Sita Rai')
        ->assertJsonPath('data.customer_profile.display_name', 'Sita')
        ->assertJsonPath('data.locale', 'hi');

    $this->patchJson('/api/v1/me', ['locale' => 'fr'])
        ->assertUnprocessable()
        ->assertJsonValidationErrors(['locale']);
});

test('customer can manage addresses and cannot mutate another customers address', function () {
    $owner = User::factory()->phoneOnly()->create();
    $other = User::factory()->phoneOnly()->create();

    Sanctum::actingAs($owner);

    $first = $this->postJson('/api/v1/addresses', [
        'label' => 'Home',
        'address_text' => 'Jhamsikhel, Lalitpur',
        'latitude' => 27.6795,
        'longitude' => 85.3119,
    ])->assertCreated();

    $firstId = $first->json('data.id');
    expect($first->json('data.is_default'))->toBeTrue();

    $second = $this->postJson('/api/v1/addresses', [
        'label' => 'Office',
        'address_text' => 'Durbar Marg, Kathmandu',
        'latitude' => 27.7105,
        'longitude' => 85.3177,
        'is_default' => true,
    ])->assertCreated();

    expect($second->json('data.is_default'))->toBeTrue();
    expect(UserAddress::query()->findOrFail($firstId)->is_default)->toBeFalse();

    $this->getJson('/api/v1/addresses')
        ->assertOk()
        ->assertJsonCount(2, 'data');

    Sanctum::actingAs($other);

    $this->patchJson("/api/v1/addresses/{$firstId}", [
        'label' => 'Hijacked',
    ])->assertForbidden();

    $this->deleteJson("/api/v1/addresses/{$firstId}")
        ->assertForbidden();
});

test('authenticated api user can register device push token without leaking token in response', function () {
    $user = User::factory()->phoneOnly()->create();
    Sanctum::actingAs($user);

    $response = $this->postJson('/api/v1/devices', [
        'platform' => 'android',
        'push_token' => 'secret-fcm-token-123456',
        'device_id' => 'device-abc',
        'app_version' => '1.0.0',
    ])->assertCreated();

    $response->assertJsonMissing(['push_token' => 'secret-fcm-token-123456']);
    expect($user->devices()->count())->toBe(1);
});
