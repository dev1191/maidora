<?php

use App\Domain\Booking\Models\Booking;
use App\Domain\Worker\Models\WorkerProfile;
use App\Enums\BookingStatus;
use App\Enums\UserStatus;
use App\Enums\WorkerAvailabilityStatus;
use App\Models\User;
use Spatie\Activitylog\Models\Activity;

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

test('dashboard metrics reflect created bookings', function () {
    $staff = createStaffUser();
    $this->actingAs($staff);

    // Create bookings today with different statuses
    Booking::factory()->count(3)->create([
        'status' => BookingStatus::Searching,
        'total_amount' => 500.00,
        'currency' => 'NPR',
    ]);
    Booking::factory()->create([
        'status' => BookingStatus::Pending,
        'total_amount' => 300.00,
        'currency' => 'NPR',
    ]);
    Booking::factory()->create([
        'status' => BookingStatus::Completed,
        'total_amount' => 700.00,
        'currency' => 'NPR',
    ]);

    $response = $this->get(route('admin.dashboard'));
    $response->assertOk();

    $response->assertInertia(fn ($page) => $page
        ->where('metrics.bookingsToday', 5)
        ->where('metrics.searchingCount', 4)
    );
});

test('dashboard booking trend includes revenue data', function () {
    $staff = createStaffUser();
    $this->actingAs($staff);

    Booking::factory()->create([
        'total_amount' => 500.00,
        'currency' => 'NPR',
    ]);

    $response = $this->get(route('admin.dashboard'));
    $response->assertOk();

    $response->assertInertia(fn ($page) => $page
        ->has('bookingsTrend')
    );
});

test('dashboard reflects online and busy worker counts', function () {
    $staff = createStaffUser();
    $this->actingAs($staff);

    WorkerProfile::factory()->create([
        'availability_status' => WorkerAvailabilityStatus::Online,
    ]);
    WorkerProfile::factory()->create([
        'availability_status' => WorkerAvailabilityStatus::Busy,
    ]);

    $response = $this->get(route('admin.dashboard'));
    $response->assertOk();

    $response->assertInertia(fn ($page) => $page
        ->where('metrics.workersOnlineCount', 1)
        ->where('metrics.workersBusyCount', 1)
    );
});

test('dashboard includes booking status distribution', function () {
    $staff = createStaffUser();
    $this->actingAs($staff);

    Booking::factory()->count(2)->create(['status' => BookingStatus::Searching]);
    Booking::factory()->create(['status' => BookingStatus::Completed]);
    Booking::factory()->create(['status' => BookingStatus::Cancelled]);

    $response = $this->get(route('admin.dashboard'));
    $response->assertOk();

    $response->assertInertia(fn ($page) => $page
        ->where('metrics.bookingStatusDistribution.searching', 2)
        ->where('metrics.bookingStatusDistribution.completed', 1)
        ->where('metrics.bookingStatusDistribution.cancelled', 1)
    );
});

test('dashboard includes worker availability trend', function () {
    $staff = createStaffUser();
    $this->actingAs($staff);

    $worker = WorkerProfile::factory()->create();
    $today = now()->startOfDay();

    Activity::create([
        'log_name' => 'default',
        'description' => 'Updated availability status',
        'subject_type' => WorkerProfile::class,
        'subject_id' => $worker->id,
        'event' => 'updated',
        'attribute_changes' => [
            'availability_status' => ['offline', 'online'],
        ],
        'created_at' => $today,
        'updated_at' => $today,
    ]);

    $response = $this->get(route('admin.dashboard'));
    $response->assertOk();

    $response->assertInertia(fn ($page) => $page
        ->has('workerAvailabilityTrend')
    );
});
