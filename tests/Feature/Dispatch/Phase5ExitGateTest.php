<?php

use App\Domain\Booking\Models\Booking;
use App\Domain\Catalog\Models\Service;
use App\Domain\Catalog\Models\ServiceCategory;
use App\Domain\Customer\Models\UserAddress;
use App\Domain\Dispatch\Actions\AssignWorkerAction;
use App\Domain\Dispatch\Events\WorkerAssigned;
use App\Domain\Dispatch\Models\BookingAssignment;
use App\Domain\Identity\Support\PermissionCatalog;
use App\Domain\Notification\Models\NotificationDelivery;
use App\Domain\Notification\Services\RealtimePublisher;
use App\Domain\Worker\Models\WorkerProfile;
use App\Domain\Zone\Models\ServiceZone;
use App\Enums\BookingAssignmentStatus;
use App\Enums\BookingStatus;
use App\Enums\BookingType;
use App\Enums\UserStatus;
use App\Enums\WorkerApprovalStatus;
use App\Enums\WorkerAvailabilityStatus;
use App\Models\User;
use Illuminate\Support\Facades\Event;
use Laravel\Sanctum\Sanctum;
use Spatie\Activitylog\Models\Activity;

function makePhase5BookingAndWorkers(): array
{
    $zone = ServiceZone::factory()->create([
        'name' => 'Phase 5 Zone',
        'code' => 'P5-'.fake()->unique()->numberBetween(100, 999),
    ]);

    $category = ServiceCategory::query()->create([
        'name' => 'Cleaning',
        'slug' => 'cleaning-'.fake()->unique()->numberBetween(100, 999),
        'active' => true,
        'sort_order' => 1,
    ]);

    $service = Service::query()->create([
        'category_id' => $category->id,
        'name' => 'Standard Clean',
        'slug' => 'standard-clean-'.fake()->unique()->numberBetween(100, 999),
        'default_duration_minutes' => 60,
        'active' => true,
    ]);

    $customer = User::factory()->create(['status' => UserStatus::Active]);
    $address = UserAddress::factory()->create([
        'user_id' => $customer->id,
        'zone_id' => $zone->id,
    ]);

    $booking = Booking::query()->create([
        'booking_number' => 'BK-P5-'.fake()->unique()->numberBetween(1000, 9999),
        'customer_id' => $customer->id,
        'address_id' => $address->id,
        'zone_id' => $zone->id,
        'booking_type' => BookingType::Instant,
        'status' => BookingStatus::Searching,
        'scheduled_start_at' => now()->addMinutes(20),
        'scheduled_end_at' => now()->addMinutes(80),
        'duration_minutes' => 60,
        'subtotal' => 500,
        'discount_amount' => 0,
        'tax_amount' => 0,
        'platform_fee' => 0,
        'total_amount' => 500,
        'currency' => 'NPR',
        'pricing_snapshot' => ['subtotal' => 500, 'total' => 500],
        'address_snapshot' => ['line_1' => '123 Test St'],
    ]);

    $workerUserA = User::factory()->create(['status' => UserStatus::Active]);
    $workerA = WorkerProfile::factory()->create([
        'user_id' => $workerUserA->id,
        'home_zone_id' => $zone->id,
        'approval_status' => WorkerApprovalStatus::Approved,
        'availability_status' => WorkerAvailabilityStatus::Online,
    ]);

    $workerUserB = User::factory()->create(['status' => UserStatus::Active]);
    $workerB = WorkerProfile::factory()->create([
        'user_id' => $workerUserB->id,
        'home_zone_id' => $zone->id,
        'approval_status' => WorkerApprovalStatus::Approved,
        'availability_status' => WorkerAvailabilityStatus::Online,
    ]);

    return compact('zone', 'service', 'customer', 'booking', 'workerA', 'workerB');
}

it('allows an approved worker to pause availability', function () {
    $ctx = makePhase5BookingAndWorkers();
    Sanctum::actingAs($ctx['workerA']->user);

    $this->postJson('/api/v1/worker/availability/pause')
        ->assertOk()
        ->assertJsonPath('data.availability_status', WorkerAvailabilityStatus::Paused->value);

    expect($ctx['workerA']->fresh()->availability_status)->toBe(WorkerAvailabilityStatus::Paused);
});

it('requires an audit reason to reassign a worker and logs the override', function () {
    Event::fake([WorkerAssigned::class]);

    $ctx = makePhase5BookingAndWorkers();
    $admin = createStaffUser(PermissionCatalog::ROLE_OPERATIONS_MANAGER);

    app(AssignWorkerAction::class)->execute(
        booking: $ctx['booking'],
        worker: $ctx['workerA'],
        admin: $admin,
        overrideReason: 'Initial manual assign',
    );

    expect($ctx['workerA']->fresh()->availability_status)->toBe(WorkerAvailabilityStatus::Busy);

    $this->actingAs($admin)
        ->post("/admin/dispatch/{$ctx['booking']->id}/reassign", [
            'worker_id' => $ctx['workerB']->id,
            'override_reason' => '',
        ])
        ->assertSessionHasErrors('override_reason');

    $this->actingAs($admin)
        ->post("/admin/dispatch/{$ctx['booking']->id}/reassign", [
            'worker_id' => $ctx['workerB']->id,
            'override_reason' => 'Worker A reported vehicle breakdown',
        ])
        ->assertRedirect();

    $booking = $ctx['booking']->fresh(['activeAssignment', 'execution']);

    expect($booking->status)->toBe(BookingStatus::Assigned)
        ->and($booking->activeAssignment->worker_id)->toBe($ctx['workerB']->id)
        ->and($booking->execution->worker_id)->toBe($ctx['workerB']->id)
        ->and($ctx['workerA']->fresh()->availability_status)->toBe(WorkerAvailabilityStatus::Online)
        ->and($ctx['workerB']->fresh()->availability_status)->toBe(WorkerAvailabilityStatus::Busy);

    $cancelledAssignment = BookingAssignment::query()
        ->where('booking_id', $ctx['booking']->id)
        ->where('worker_id', $ctx['workerA']->id)
        ->first();

    expect($cancelledAssignment?->status)->toBe(BookingAssignmentStatus::Cancelled);

    $audit = Activity::query()
        ->where('subject_id', $ctx['booking']->id)
        ->where('description', 'booking.manual_worker_reassigned')
        ->latest('id')
        ->first();

    expect($audit)->not->toBeNull()
        ->and($audit->properties->get('override_reason'))->toBe('Worker A reported vehicle breakdown');
});

it('records notification_deliveries for realtime events and push notifications', function () {
    Event::fake([WorkerAssigned::class]);

    $ctx = makePhase5BookingAndWorkers();
    $admin = createStaffUser(PermissionCatalog::ROLE_OPERATIONS_MANAGER);

    $booking = app(AssignWorkerAction::class)->execute(
        booking: $ctx['booking'],
        worker: $ctx['workerA'],
        admin: $admin,
        overrideReason: 'Dispatch audit test',
    );

    /** @var RealtimePublisher $publisher */
    $publisher = app(RealtimePublisher::class);

    $pushDelivery = $publisher->sendPush(
        recipientUser: $ctx['workerA']->user,
        deviceToken: 'fcm-test-token-123',
        eventType: 'worker.assigned',
        title: 'New Booking Assigned',
        body: "Booking {$booking->booking_number} assigned to you.",
        data: ['booking_id' => $booking->id],
    );

    $realtimeDelivery = $publisher->publishEvent(
        event: new WorkerAssigned($booking, $booking->activeAssignment),
        eventType: 'worker.assigned',
        recipientUser: $ctx['customer'],
        channel: "customer.{$ctx['customer']->id}",
        payload: ['booking_id' => $booking->id],
    );

    expect($pushDelivery)->toBeInstanceOf(NotificationDelivery::class)
        ->and($pushDelivery->channel)->toBe('push')
        ->and($pushDelivery->provider)->toBe('log_fcm')
        ->and($pushDelivery->status)->toBe('sent')
        ->and($pushDelivery->provider_reference)->not->toBeNull()
        ->and($realtimeDelivery->channel)->toBe('realtime')
        ->and($realtimeDelivery->status)->toBe('sent');
});
