<?php

use App\Domain\Customer\Models\CustomerProfile;
use App\Domain\Customer\Models\UserAddress;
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

test('authorized admins can open the customer edit page with profile and address tabs', function () {
    $ops = createStaffUser(PermissionCatalog::ROLE_OPERATIONS_MANAGER);
    $verifier = createStaffUser(PermissionCatalog::ROLE_WORKER_VERIFIER);

    $customerUser = User::factory()->phoneOnly()->create();
    $customer = CustomerProfile::factory()->create(['user_id' => $customerUser->id]);
    UserAddress::factory()->create([
        'user_id' => $customerUser->id,
        'label' => 'Home',
        'is_default' => true,
    ]);

    $this->actingAs($verifier)
        ->get(route('admin.customers.edit', $customer))
        ->assertForbidden();

    $this->actingAs($ops)
        ->get(route('admin.customers.edit', ['customer' => $customer, 'tab' => 'addresses']))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('admin/customers/edit')
            ->where('customer.id', $customer->id)
            ->where('customer.phone', $customerUser->phone)
            ->where('tab', 'addresses')
            ->has('customer.addresses', 1)
            ->where('customer.addresses.0.label', 'Home')
        );

    $this->actingAs($ops)
        ->get(route('admin.customers.edit', ['customer' => $customer, 'tab' => 'bogus']))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->where('tab', 'profile'));
});

test('authorized admins can add a customer address while unauthorized roles receive 403', function () {
    $ops = createStaffUser(PermissionCatalog::ROLE_OPERATIONS_MANAGER);
    $verifier = createStaffUser(PermissionCatalog::ROLE_WORKER_VERIFIER);

    $customerUser = User::factory()->phoneOnly()->create();
    $customer = CustomerProfile::factory()->create(['user_id' => $customerUser->id]);

    $payload = [
        'label' => 'Home',
        'address_text' => 'Lazimpat, Kathmandu',
        'latitude' => 27.7225,
        'longitude' => 85.3219,
        'instructions' => 'Use the side gate',
        'is_default' => true,
    ];

    $this->actingAs($verifier)
        ->post(route('admin.customers.addresses.store', $customer), $payload)
        ->assertForbidden();

    $this->actingAs($ops)
        ->post(route('admin.customers.addresses.store', $customer), [])
        ->assertSessionHasErrors(['label', 'address_text', 'latitude', 'longitude']);

    $this->actingAs($ops)
        ->from(route('admin.customers.edit', ['customer' => $customer, 'tab' => 'addresses']))
        ->post(route('admin.customers.addresses.store', $customer), $payload)
        ->assertRedirect(route('admin.customers.edit', ['customer' => $customer, 'tab' => 'addresses']))
        ->assertSessionHasNoErrors();

    $address = $customerUser->addresses()->firstOrFail();
    expect($address->label)->toBe('Home');
    expect($address->address_text)->toBe('Lazimpat, Kathmandu');
    expect($address->instructions)->toBe('Use the side gate');
    expect($address->is_default)->toBeTrue();
    expect((float) $address->latitude)->toBe(27.7225);
    expect((float) $address->longitude)->toBe(85.3219);
});

test('authorized admins can update a customer address while other customers addresses are protected', function () {
    $ops = createStaffUser(PermissionCatalog::ROLE_OPERATIONS_MANAGER);
    $verifier = createStaffUser(PermissionCatalog::ROLE_WORKER_VERIFIER);

    $customerUser = User::factory()->phoneOnly()->create();
    $customer = CustomerProfile::factory()->create(['user_id' => $customerUser->id]);

    $otherUser = User::factory()->phoneOnly()->create();
    CustomerProfile::factory()->create(['user_id' => $otherUser->id]);

    $existingDefault = UserAddress::factory()->create([
        'user_id' => $customerUser->id,
        'label' => 'Old Home',
        'is_default' => true,
    ]);
    $address = UserAddress::factory()->create([
        'user_id' => $customerUser->id,
        'label' => 'Office',
        'is_default' => false,
    ]);
    $foreignAddress = UserAddress::factory()->create([
        'user_id' => $otherUser->id,
    ]);

    $this->actingAs($verifier)
        ->patch(route('admin.customers.addresses.update', [$customer, $address]), [
            'label' => 'New Office',
            'address_text' => 'Baneshwor, Kathmandu',
            'latitude' => 27.6866,
            'longitude' => 85.3366,
            'instructions' => 'Ring the bell twice',
            'is_default' => true,
        ])
        ->assertForbidden();

    $this->actingAs($ops)
        ->patch(route('admin.customers.addresses.update', [$customer, $foreignAddress]), [
            'label' => 'Hijacked',
            'address_text' => 'Somewhere',
            'latitude' => 27.7,
            'longitude' => 85.3,
        ])
        ->assertNotFound();

    $this->actingAs($ops)
        ->patch(route('admin.customers.addresses.update', [$customer, $address]), [
            'label' => 'New Office',
            'address_text' => 'Baneshwor, Kathmandu',
            'latitude' => 27.6866,
            'longitude' => 85.3366,
            'instructions' => 'Ring the bell twice',
            'is_default' => true,
        ])
        ->assertRedirect()
        ->assertSessionHasNoErrors();

    $fresh = $address->fresh();
    expect($fresh->label)->toBe('New Office');
    expect($fresh->address_text)->toBe('Baneshwor, Kathmandu');
    expect($fresh->instructions)->toBe('Ring the bell twice');
    expect($fresh->is_default)->toBeTrue();
    expect((float) $fresh->latitude)->toBe(27.6866);
    expect($existingDefault->fresh()->is_default)->toBeFalse();
    expect($foreignAddress->fresh()->label)->not->toBe('Hijacked');
});
