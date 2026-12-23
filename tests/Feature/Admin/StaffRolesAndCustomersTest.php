<?php

use App\Domain\Customer\Models\CustomerProfile;
use App\Domain\Identity\Support\PermissionCatalog;
use App\Domain\Zone\Models\ServiceZone;
use App\Enums\UserStatus;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Inertia\Testing\AssertableInertia as Assert;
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

    Excel::assertQueued('exports/customers-'.$exportTime->format('Ymd-His').'.xlsx', 'local');
});

test('authorized admins can view a customer service pack list with filters while unauthorized roles receive 403', function () {
    $ops = createStaffUser(PermissionCatalog::ROLE_OPERATIONS_MANAGER);
    $verifier = createStaffUser(PermissionCatalog::ROLE_WORKER_VERIFIER);

    $customerUser = User::factory()->phoneOnly()->create();
    $customer = CustomerProfile::factory()->create(['user_id' => $customerUser->id]);

    $servicePackId = DB::table('service_packs')->insertGetId([
        'name' => 'Monthly Clean Pack',
        'visit_count' => 4,
        'duration_minutes' => 60,
        'validity_days' => 30,
        'price' => 199,
        'is_active' => true,
        'created_at' => now(),
        'updated_at' => now(),
    ]);

    // Inserted first so the active pack (higher id) sorts first via latest('id').
    DB::table('customer_packs')->insert([
        'customer_id' => $customerUser->id,
        'service_pack_id' => $servicePackId,
        'remaining_visits' => 4,
        'expires_at' => now()->addDays(30),
        'status' => 'pending_payment',
        'created_at' => now()->subDays(10),
        'updated_at' => now()->subDays(10),
    ]);

    $activePackId = DB::table('customer_packs')->insertGetId([
        'customer_id' => $customerUser->id,
        'service_pack_id' => $servicePackId,
        'remaining_visits' => 3,
        'expires_at' => now()->addDays(20),
        'status' => 'active',
        'created_at' => now()->subDays(2),
        'updated_at' => now()->subDays(2),
    ]);

    $this->actingAs($verifier)
        ->get(route('admin.customers.servicepacks', $customer))
        ->assertForbidden();

    $this->actingAs($ops)
        ->get(route('admin.customers.servicepacks', $customer))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('admin/customers/servicepacks/index')
            ->where('customer.id', $customer->id)
            ->has('packs.data', 2)
            ->where('packs.data.0.id', $activePackId)
            ->where('packs.data.0.pack_name', 'Monthly Clean Pack')
            ->where('packs.data.0.remaining_visits', 3)
            ->where('packs.data.0.used_visits', 1)
            ->where('packs.data.0.status', 'active')
        );

    // Status filter narrows the list to pending_payment packs only.
    $this->actingAs($ops)
        ->get(route('admin.customers.servicepacks', $customer).'?filter[status]=pending_payment')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('admin/customers/servicepacks/index')
            ->has('packs.data', 1)
            ->where('packs.data.0.status', 'pending_payment')
        );
});
