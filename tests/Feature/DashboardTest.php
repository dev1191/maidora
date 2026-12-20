<?php

use App\Domain\Booking\Models\Booking;
use App\Domain\Compensation\Models\Payout;
use App\Domain\Compensation\Models\PayoutPeriod;
use App\Domain\Identity\Support\PermissionCatalog;
use App\Domain\Payment\Models\CustomerWallet;
use App\Domain\Support\Models\BookingWorkerReview;
use App\Domain\Worker\Models\WorkerProfile;
use App\Domain\Zone\Models\ServiceZone;
use App\Enums\BookingStatus;
use App\Enums\PayoutStatus;
use App\Enums\UserStatus;
use App\Enums\WorkerAvailabilityStatus;
use App\Models\User;
use Illuminate\Support\Facades\Cache;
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

test('dashboard includes financial summary', function () {
    $staff = createStaffUser();
    $this->actingAs($staff);

    Cache::forget('admin:dashboard:metrics');

    // Create bookings today for revenue
    Booking::factory()->create([
        'status' => BookingStatus::Completed,
        'total_amount' => 500.00,
        'currency' => 'NPR',
    ]);

    // Create payouts
    $period = PayoutPeriod::create([
        'code' => 'TEST-PERIOD-'.uniqid(),
        'name' => 'Test Period',
        'period_start_date' => now()->startOfMonth(),
        'period_end_date' => now()->endOfMonth(),
        'currency' => 'NPR',
        'status' => 'open',
    ]);

    Payout::create([
        'payout_number' => 'PO-TEST-'.uniqid(),
        'payout_period_id' => $period->id,
        'worker_profile_id' => WorkerProfile::factory()->create()->id,
        'currency' => 'NPR',
        'gross_minor' => 30000,
        'deduction_minor' => 0,
        'net_minor' => 30000,
        'status' => PayoutStatus::Paid,
        'paid_at' => now(),
    ]);
    Payout::create([
        'payout_number' => 'PO-TEST-'.uniqid(),
        'payout_period_id' => $period->id,
        'worker_profile_id' => WorkerProfile::factory()->create()->id,
        'currency' => 'NPR',
        'gross_minor' => 15000,
        'deduction_minor' => 0,
        'net_minor' => 15000,
        'status' => PayoutStatus::Pending,
    ]);

    // Create customer wallet
    CustomerWallet::create([
        'customer_id' => User::factory()->create()->id,
        'currency' => 'NPR',
        'balance' => 250.50,
    ]);

    $response = $this->get(route('admin.dashboard'));
    $response->assertOk();

    $response->assertInertia(fn ($page) => $page
        ->where('metrics.revenueToday', 500)
        ->where('metrics.payoutsPaidToday', 30000)
        ->where('metrics.pendingPayouts', 15000)
        ->where('metrics.totalWalletBalance', 250.50)
    );
});

test('dashboard includes customer satisfaction metrics', function () {
    $staff = createStaffUser();
    $this->actingAs($staff);
    Cache::forget('admin:dashboard:metrics');

    $worker = WorkerProfile::factory()->create();
    $customer = User::factory()->create();
    $booking = Booking::factory()->create([
        'customer_id' => $customer->id,
        'status' => BookingStatus::Completed,
    ]);

    // Create reviews with different ratings
    BookingWorkerReview::create([
        'booking_id' => $booking->id,
        'worker_profile_id' => $worker->id,
        'customer_id' => $customer->id,
        'rating' => 5,
    ]);
    BookingWorkerReview::create([
        'booking_id' => Booking::factory()->create([
            'customer_id' => $customer->id,
            'status' => BookingStatus::Completed,
        ])->id,
        'worker_profile_id' => $worker->id,
        'customer_id' => $customer->id,
        'rating' => 4,
    ]);
    BookingWorkerReview::create([
        'booking_id' => Booking::factory()->create([
            'customer_id' => $customer->id,
            'status' => BookingStatus::Completed,
        ])->id,
        'worker_profile_id' => $worker->id,
        'customer_id' => $customer->id,
        'rating' => 2,
    ]);

    $response = $this->get(route('admin.dashboard'));
    $response->assertOk();

    $response->assertInertia(fn ($page) => $page
        ->where('metrics.avgWorkerRating', 3.7)
        ->where('metrics.totalReviewsCount', 3)
        ->where('metrics.ratingDistribution.5', 1)
        ->where('metrics.ratingDistribution.4', 1)
        ->where('metrics.ratingDistribution.2', 1)
    );
});

test('dashboard filters bookings and workers by service area zone', function () {
    $staff = createStaffUser();
    $this->actingAs($staff);

    $zoneA = ServiceZone::factory()->create(['name' => 'North Zone', 'active' => true]);
    $zoneB = ServiceZone::factory()->create(['name' => 'South Zone', 'active' => true]);

    Booking::factory()->count(2)->create([
        'zone_id' => $zoneA->id,
        'status' => BookingStatus::Searching,
    ]);
    Booking::factory()->count(3)->create([
        'zone_id' => $zoneB->id,
        'status' => BookingStatus::Completed,
    ]);

    WorkerProfile::factory()->create([
        'home_zone_id' => $zoneA->id,
        'availability_status' => WorkerAvailabilityStatus::Online,
    ]);
    WorkerProfile::factory()->count(2)->create([
        'home_zone_id' => $zoneB->id,
        'availability_status' => WorkerAvailabilityStatus::Online,
    ]);

    $response = $this->get(route('admin.dashboard', ['zone_id' => $zoneA->id]));
    $response->assertOk();

    $response->assertInertia(fn ($page) => $page
        ->where('selectedZoneId', $zoneA->id)
        ->where('metrics.bookingsToday', 2)
        ->where('metrics.searchingCount', 2)
        ->where('metrics.workersOnlineCount', 1)
        ->where('metrics.workerCount', 1)
        ->has('zones', 2)
    );
});

test('dashboard ignores invalid service area zone id', function () {
    $staff = createStaffUser();
    $this->actingAs($staff);

    Booking::factory()->count(2)->create();

    $response = $this->get(route('admin.dashboard', ['zone_id' => 999999]));
    $response->assertOk();

    $response->assertInertia(fn ($page) => $page
        ->where('selectedZoneId', null)
        ->where('metrics.bookingsToday', 2)
    );
});

test('only roles with dashboard analytics permission can visit analytics dashboard', function () {
    $finance = createStaffUser(PermissionCatalog::ROLE_FINANCE);
    $this->actingAs($finance);
    $this->get(route('admin.dashboard.analytics'))->assertOk();

    $ops = createStaffUser(PermissionCatalog::ROLE_OPERATIONS_MANAGER);
    $this->actingAs($ops);
    $this->get(route('admin.dashboard.analytics'))->assertOk();

    $dispatcher = createStaffUser(PermissionCatalog::ROLE_DISPATCHER);
    $this->actingAs($dispatcher);
    $this->get(route('admin.dashboard.analytics'))->assertForbidden();

    $support = createStaffUser(PermissionCatalog::ROLE_SUPPORT_AGENT);
    $this->actingAs($support);
    $this->get(route('admin.dashboard.analytics'))->assertForbidden();
});

test('analytics dashboard supports 7, 30, and 90 day trend filters', function () {
    $staff = createStaffUser(PermissionCatalog::ROLE_SUPER_ADMIN);
    $this->actingAs($staff);

    $this->get(route('admin.dashboard.analytics', ['days' => 30]))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->where('selectedDays', 30)
            ->has('bookingsTrend', 30)
            ->has('workerAvailabilityTrend', 30)
        );

    $this->get(route('admin.dashboard.analytics', ['days' => 999]))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->where('selectedDays', 7)
            ->has('bookingsTrend', 7)
        );
});

test('dashboard refresh endpoint clears cache and preserves filters', function () {
    $zone = ServiceZone::factory()->create(['active' => true]);

    $dispatcher = createStaffUser(PermissionCatalog::ROLE_DISPATCHER);
    $this->actingAs($dispatcher);

    $this->post(route('admin.dashboard.refresh'), [
        'page' => 'overview',
        'zone_id' => $zone->id,
    ])->assertRedirect(route('admin.dashboard', ['zone_id' => $zone->id]));

    $this->post(route('admin.dashboard.refresh'), [
        'page' => 'analytics',
        'zone_id' => $zone->id,
        'days' => 30,
    ])->assertForbidden();

    $finance = createStaffUser(PermissionCatalog::ROLE_FINANCE);
    $this->actingAs($finance);

    $this->post(route('admin.dashboard.refresh'), [
        'page' => 'analytics',
        'zone_id' => $zone->id,
        'days' => 30,
    ])->assertRedirect(route('admin.dashboard.analytics', [
        'zone_id' => $zone->id,
        'days' => 30,
    ]));
});
