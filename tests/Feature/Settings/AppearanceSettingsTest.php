<?php

use App\Enums\UserStatus;
use App\Models\User;
use App\Settings\AppearanceSettings;
use Inertia\Testing\AssertableInertia as Assert;
use Spatie\Permission\Models\Role;

function makeSettingsAdmin(): User
{
    $role = Role::findOrCreate('super_admin', 'web');

    /** @var User $admin */
    $admin = User::factory()->create([
        'status' => UserStatus::Active,
        'email_verified_at' => now(),
    ]);
    $admin->assignRole($role);

    return $admin;
}

it('renders dynamic appearance settings and updates them', function () {
    $admin = makeSettingsAdmin();

    $this->actingAs($admin)
        ->get('/admin/account/appearance')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('settings/appearance')
            ->has('appearance.primary_color')
            ->has('appearance.secondary_color')
            ->has('appearance.radius')
            ->has('appearance.theme')
        );

    $this->actingAs($admin)
        ->put('/admin/account/appearance', [
            'primary_color' => '#2563eb',
            'secondary_color' => '#e2e8f0',
            'radius' => '0.75rem',
            'theme' => 'dark',
        ])
        ->assertRedirect();

    $settings = app(AppearanceSettings::class);
    expect($settings->primary_color)->toBe('#2563eb')
        ->and($settings->secondary_color)->toBe('#e2e8f0')
        ->and($settings->radius)->toBe('0.75rem')
        ->and($settings->theme)->toBe('dark');
});

it('validates appearance settings payload', function () {
    $admin = makeSettingsAdmin();

    $this->actingAs($admin)
        ->put('/admin/account/appearance', [
            'primary_color' => 'invalid-color',
            'secondary_color' => '#112233',
            'radius' => '99rem',
            'theme' => 'neon',
        ])
        ->assertSessionHasErrors(['primary_color', 'radius', 'theme']);
});
