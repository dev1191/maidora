<?php

use App\Models\User;
use Laravel\Sanctum\Sanctum;

test('locale is persisted and returned in /me', function () {
    $user = User::factory()->phoneOnly()->create();
    Sanctum::actingAs($user);

    $this->patchJson('/api/v1/me', ['locale' => 'hi'])
        ->assertOk()
        ->assertJsonPath('data.locale', 'hi');

    $this->getJson('/api/v1/me')
        ->assertOk()
        ->assertJsonPath('data.locale', 'hi');
});

test('invalid locale is rejected', function () {
    $user = User::factory()->phoneOnly()->create();
    Sanctum::actingAs($user);

    $this->patchJson('/api/v1/me', ['locale' => 'fr'])
        ->assertUnprocessable()
        ->assertJsonValidationErrors(['locale']);
});

test('default locale is en when not set', function () {
    $user = User::factory()->phoneOnly()->create();
    Sanctum::actingAs($user);

    $this->getJson('/api/v1/me')
        ->assertOk()
        ->assertJsonPath('data.locale', 'en');
});
