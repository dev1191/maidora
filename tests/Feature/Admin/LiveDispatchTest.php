<?php

use App\Domain\Booking\Actions\TransitionBookingStatusAction;
use App\Domain\Booking\Models\Booking;
use App\Domain\Catalog\Models\Service;
use App\Domain\Catalog\Models\ServiceCategory;
use App\Domain\Customer\Models\UserAddress;
use App\Domain\Dispatch\Actions\CreateWorkerOfferAction;
use App\Domain\Dispatch\Actions\FindEligibleWorkersAction;
use App\Domain\Dispatch\Actions\RankCandidatesAction;
use App\Domain\Dispatch\Events\WorkerAssigned;
use App\Domain\Dispatch\Jobs\DispatchBookingJob;
use App\Domain\Dispatch\Models\BookingAssignment;
use App\Domain\Worker\Models\WorkerProfile;
use App\Domain\Worker\Models\WorkerService;
use App\Domain\Zone\Models\ServiceZone;
use App\Enums\AssignmentType;
use App\Enums\BookingItemType;
use App\Enums\BookingStatus;
use App\Enums\BookingType;
use App\Enums\UserStatus;
use App\Enums\WorkerApprovalStatus;
use App\Enums\WorkerAvailabilityStatus;
use App\Enums\WorkerServiceEligibilityStatus;
use App\Events\DispatchUpdated;
use App\Models\User;
use App\Notifications\DispatchFailedAdminNotification;
use App\Settings\BookingSettings;
use Illuminate\Support\Facades\Event;
use Illuminate\Support\Facades\Notification;
use Illuminate\Support\Facades\Queue;
use Inertia\Testing\AssertableInertia as Assert;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

function makeDispatcherAdmin(): User
{
    $role = Role::findOrCreate('super_admin', 'web');
    Permission::findOrCreate('dispatch.manage', 'web');
    Permission::findOrCreate('bookings.view', 'web');
    $role->givePermissionTo(['dispatch.manage', 'bookings.view']);

    /** @var User $admin */
    $admin = User::factory()->create([
        'status' => UserStatus::Active,
        'email_verified_at' => now(),
    ]);
    $admin->assignRole($role);

    return $admin;
}

it('renders live dispatch board and returns ranked candidates for authorized admins', function () {
    $admin = makeDispatcherAdmin();
    $zone = ServiceZone::factory()->create();

    $category = ServiceCategory::query()->create([
        'name' => 'Cleaning',
        'slug' => 'cleaning-dispatch-test',
        'is_active' => true,
    ]);
    $service = Service::query()->create([
        'category_id' => $category->id,
        'name' => 'Deep Clean',
        'slug' => 'deep-clean-dispatch-test',
        'base_price' => 800,
        'duration_minutes' => 90,
        'is_active' => true,
    ]);

    $customer = User::factory()->create();
    $address = UserAddress::factory()->create([
        'user_id' => $customer->id,
        'zone_id' => $zone->id,
        'latitude' => '27.7172000',
        'longitude' => '85.3240000',
    ]);

    $booking = Booking::factory()->create([
        'customer_id' => $customer->id,
        'address_id' => $address->id,
        'zone_id' => $zone->id,
        'booking_type' => BookingType::Instant,
        'status' => BookingStatus::Pending,
        'scheduled_start_at' => now()->addMinutes(30),
        'scheduled_end_at' => now()->addMinutes(120),
        'duration_minutes' => 90,
        'address_snapshot' => [
            'label' => 'Home',
            'address_text' => $address->address_text,
            'latitude' => 27.7172,
            'longitude' => 85.3240,
        ],
    ]);

    $booking->items()->create([
        'item_type' => BookingItemType::Package,
        'service_id' => $service->id,
        'name_snapshot' => $service->name,
        'duration_minutes' => 90,
        'unit_price' => 800,
        'quantity' => 1,
        'total_price' => 800,
    ]);

    $workerUser = User::factory()->create(['status' => UserStatus::Active]);
    $worker = WorkerProfile::factory()->create([
        'user_id' => $workerUser->id,
        'home_zone_id' => $zone->id,
        'approval_status' => WorkerApprovalStatus::Approved,
        'availability_status' => WorkerAvailabilityStatus::Online,
        'current_latitude' => '27.7175000',
        'current_longitude' => '85.3242000',
        'location_updated_at' => now(),
    ]);
    WorkerService::query()->create([
        'worker_id' => $worker->id,
        'service_id' => $service->id,
        'eligibility_status' => WorkerServiceEligibilityStatus::Approved,
        'approved_at' => now(),
    ]);

    $this->actingAs($admin)
        ->get('/admin/dispatch')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('admin/dispatch/index')
            ->has('activeBookings.data', 1)
            ->has('onlineWorkers', 1)
        );

    $this->actingAs($admin)
        ->getJson("/admin/dispatch/candidates?booking_id={$booking->id}")
        ->assertOk()
        ->assertJsonPath('candidates.0.id', $worker->id);

    $unauthorized = User::factory()->create(['status' => UserStatus::Active, 'email_verified_at' => now()]);
    $this->actingAs($unauthorized)
        ->get('/admin/dispatch')
        ->assertForbidden();
});

it('starts auto-dispatch and performs audited manual worker override from admin dispatch', function () {
    Event::fake([WorkerAssigned::class]);
    Queue::fake();

    $admin = makeDispatcherAdmin();
    $zone = ServiceZone::factory()->create();
    $customer = User::factory()->create();
    $address = UserAddress::factory()->create([
        'user_id' => $customer->id,
        'zone_id' => $zone->id,
    ]);

    $booking = Booking::factory()->create([
        'customer_id' => $customer->id,
        'address_id' => $address->id,
        'zone_id' => $zone->id,
        'booking_type' => BookingType::Instant,
        'status' => BookingStatus::Pending,
        'scheduled_start_at' => now()->addMinutes(30),
        'scheduled_end_at' => now()->addMinutes(90),
        'duration_minutes' => 60,
    ]);

    $this->actingAs($admin)
        ->post("/admin/dispatch/{$booking->id}/start")
        ->assertRedirect();

    expect($booking->fresh()->status)->toBe(BookingStatus::Searching);
    Queue::assertPushed(DispatchBookingJob::class);

    $workerUser = User::factory()->create(['status' => UserStatus::Active]);
    $worker = WorkerProfile::factory()->create([
        'user_id' => $workerUser->id,
        'home_zone_id' => $zone->id,
        'approval_status' => WorkerApprovalStatus::Approved,
        'availability_status' => WorkerAvailabilityStatus::Online,
    ]);

    $this->actingAs($admin)
        ->post("/admin/dispatch/{$booking->id}/assign", [
            'worker_id' => $worker->id,
            'override_reason' => 'VIP priority request',
        ])
        ->assertRedirect();

    expect($booking->fresh()->status)->toBe(BookingStatus::Assigned);

    /** @var BookingAssignment $assignment */
    $assignment = BookingAssignment::query()
        ->where('booking_id', $booking->id)
        ->where('worker_id', $worker->id)
        ->firstOrFail();

    expect($assignment->assignment_type)->toBe(AssignmentType::Manual);
    expect($assignment->assigned_by)->toBe($admin->id);
    expect($assignment->override_reason)->toBe('VIP priority request');
    Event::assertDispatched(WorkerAssigned::class);
});

it('notifies dispatch admins and broadcasts when dispatch rounds are exhausted', function () {
    Event::fake([DispatchUpdated::class]);
    Notification::fake();

    $admin = makeDispatcherAdmin();
    $zone = ServiceZone::factory()->create();
    $customer = User::factory()->create();
    $address = UserAddress::factory()->create([
        'user_id' => $customer->id,
        'zone_id' => $zone->id,
    ]);

    $booking = Booking::factory()->create([
        'customer_id' => $customer->id,
        'address_id' => $address->id,
        'zone_id' => $zone->id,
        'booking_type' => BookingType::Instant,
        'status' => BookingStatus::Searching,
        'scheduled_start_at' => now()->addMinutes(30),
        'scheduled_end_at' => now()->addMinutes(90),
        'duration_minutes' => 60,
    ]);

    $maxRounds = max(1, app(BookingSettings::class)->max_dispatch_rounds);
    (new DispatchBookingJob($booking->id, $maxRounds))->handle(
        app(FindEligibleWorkersAction::class),
        app(RankCandidatesAction::class),
        app(CreateWorkerOfferAction::class),
        app(TransitionBookingStatusAction::class),
    );

    expect($booking->fresh()->status)->toBe(BookingStatus::Failed);

    Event::assertDispatched(DispatchUpdated::class, function (DispatchUpdated $event) use ($booking): bool {
        return $event->bookingId === $booking->id
            && $event->status === BookingStatus::Failed->value;
    });

    Notification::assertSentTo($admin, DispatchFailedAdminNotification::class, function ($notification) use ($booking): bool {
        $payload = $notification->toArray($notification);

        return $payload['booking_id'] === $booking->id
            && $payload['booking_number'] === $booking->booking_number
            && $payload['title'] === "Dispatch failed #{$booking->booking_number}";
    });
});
