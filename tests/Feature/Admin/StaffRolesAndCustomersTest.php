<?php

use App\Domain\Customer\Models\CustomerProfile;
use App\Domain\Identity\Support\PermissionCatalog;
use App\Domain\Zone\Models\ServiceZone;
use App\Enums\UserStatus;
use App\Models\User;
use Maatwebsite\Excel\Facades\Excel;
use Spatie\Permission\Models\Role;

test('super admin can create and update staff accounts while last super admin is protected', function () {
    $superAdmin = createStaffUser(PermissionCatalog::ROLE_SUPER_ADMIN);

    $this->actingAs($superAdmin)
        ->get(route('admin.staff.index'))
        ->assertOk();

    $this->actingAs($superAdmin)
        ->post(route('admin.staff.store'), [
            'name' => 'Ops Lead',
            'email' => 'ops@maidora.local',
            'password' => 'StrongPassword123!',
            'role' => PermissionCatalog::ROLE_OPERATIONS_MANAGER,
        ])
        ->assertRedirect()
        ->assertSessionHasNoErrors();

    $ops = User::query()->where('email', 'ops@maidora.local')->firstOrFail();
    expect($ops->hasRole(PermissionCatalog::ROLE_OPERATIONS_MANAGER))->toBeTrue();

    // Cannot remove role from sole remaining active super_admin.
    $this->actingAs($superAdmin)
        ->patch(route('admin.staff.update', $superAdmin), [
            'name' => $superAdmin->name,
            'role' => PermissionCatalog::ROLE_DISPATCHER,
            'status' => UserStatus::Active->value,
        ])
        ->assertSessionHasErrors('role');
});

test('super admin can manage role permissions and view audit logs', function () {
    $superAdmin = createStaffUser(PermissionCatalog::ROLE_SUPER_ADMIN);
    $dispatcherRole = Role::findByName(PermissionCatalog::ROLE_DISPATCHER, 'web');

    $this->actingAs($superAdmin)
        ->get(route('admin.roles.index'))
        ->assertOk();

    $this->actingAs($superAdmin)
        ->put(route('admin.roles.update', $dispatcherRole), [
            'permissions' => ['admin.access', 'dashboard.view', 'bookings.view', 'dispatch.manage'],
        ])
        ->assertRedirect()
        ->assertSessionHasNoErrors();

    expect($dispatcherRole->fresh()->hasPermissionTo('workers.view'))->toBeFalse();

    $this->actingAs($superAdmin)
        ->get(route('admin.audit-logs.index'))
        ->assertOk();
});

test('operations manager can manage customers and zones while unauthorized roles receive 403', function () {
    $ops = createStaffUser(PermissionCatalog::ROLE_OPERATIONS_MANAGER);
    $verifier = createStaffUser(PermissionCatalog::ROLE_WORKER_VERIFIER);

    $customerUser = User::factory()->phoneOnly()->create();
    $customerUser->createToken('app');
    $customer = CustomerProfile::factory()->create(['user_id' => $customerUser->id]);

    $this->actingAs($verifier)
        ->get(route('admin.customers.index'))
        ->assertForbidden();

    $this->actingAs($ops)
        ->get(route('admin.customers.show', $customer))
        ->assertOk();

    $this->actingAs($ops)
        ->patch(route('admin.customers.status', $customer), [
            'status' => UserStatus::Blocked->value,
            'reason' => 'Abuse report',
        ])
        ->assertRedirect();

    expect($customerUser->fresh()->status)->toBe(UserStatus::Blocked);
    expect($customerUser->tokens()->count())->toBe(0);

    $this->actingAs($ops)
        ->post(route('admin.zones.store'), [
            'name' => 'Lalitpur Core',
            'code' => 'LAL-CORE',
            'center_latitude' => 27.6710,
            'center_longitude' => 85.3210,
            'dispatch_radius_km' => 5.5,
            'timezone' => 'Asia/Kathmandu',
        ])
        ->assertRedirect()
        ->assertSessionHasNoErrors();

    expect(ServiceZone::query()->where('code', 'LAL-CORE')->exists())->toBeTrue();
});

test('authorized admins can queue customer exports', function () {
    $superAdmin = createStaffUser(PermissionCatalog::ROLE_SUPER_ADMIN);
    $exportTime = now();
    $this->travelTo($exportTime);
    Excel::fake();

    $this->actingAs($superAdmin)
        ->from(route('admin.customers.index'))
        ->get(route('admin.customers.export'))
        ->assertRedirect(route('admin.customers.index'));

    Excel::assertQueued('exports/customers-'.$exportTime->format('Ymd-His').'.xlsx', 'public');
});
