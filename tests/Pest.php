<?php

use App\Domain\Identity\Support\PermissionCatalog;
use App\Models\User;
use Database\Seeders\RoleAndPermissionSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

pest()->extend(TestCase::class)
    ->use(RefreshDatabase::class)
    ->in('Feature');

/**
 * Create an active staff user with the specified seeded role.
 *
 * @param  array<string, mixed>  $attributes
 */
function createStaffUser(string $role = PermissionCatalog::ROLE_SUPER_ADMIN, array $attributes = []): User
{
    app(RoleAndPermissionSeeder::class)->run();

    /** @var User $user */
    $user = User::factory()->create($attributes);
    $user->syncRoles([$role]);

    return $user;
}
