<?php

use App\Domain\Booking\Models\Booking;
use App\Domain\Compensation\Models\Payout;
use App\Domain\Compensation\Models\PayoutPeriod;
use App\Domain\Payment\Models\CustomerWallet;
use App\Domain\Support\Models\BookingWorkerReview;
use App\Domain\Worker\Models\WorkerProfile;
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
