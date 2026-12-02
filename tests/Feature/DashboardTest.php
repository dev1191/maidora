<?php

use App\Enums\UserStatus;
use App\Models\User;

test('guests are redirected to the admin login page', function () {
    $response = $this->get(route('admin.dashboard'));

    $response->assertRedirect(route('login'));
});

test('non-staff authenticated users receive 403 on admin dashboard', function () {
    $user = User::factory()->create();
    $this->actingAs($user);

    $this->get(route('admin.dashboard'))->assertForbidden();
});

test('blocked staff users receive 403 on admin dashboard', function () {
    $staff = createStaffUser(attributes: ['status' => UserStatus::Blocked]);
    $this->actingAs($staff);

    $this->get(route('admin.dashboard'))->assertForbidden();
});

test('authorized staff users can visit the admin dashboard', function () {
    $staff = createStaffUser();
    $this->actingAs($staff);

    $this->get(route('admin.dashboard'))->assertOk();
});
