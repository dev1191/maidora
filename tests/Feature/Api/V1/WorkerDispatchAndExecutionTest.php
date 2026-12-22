<?php

use App\Domain\Availability\Models\WorkerShiftBlock;
use App\Domain\Booking\Actions\CancelBookingAction;
use App\Domain\Booking\Actions\TransitionBookingStatusAction;
use App\Domain\Booking\Models\Booking;
use App\Domain\Booking\Models\BookingItem;
use App\Domain\Catalog\Models\Service;
use App\Domain\Catalog\Models\ServiceCategory;
use App\Domain\Customer\Models\UserAddress;
use App\Domain\Dispatch\Actions\AcceptWorkerOfferAction;
use App\Domain\Dispatch\Actions\CreateWorkerOfferAction;
use App\Domain\Dispatch\Actions\ExpireWorkerOfferAction;
use App\Domain\Dispatch\Actions\FindEligibleWorkersAction;
use App\Domain\Dispatch\Actions\RankCandidatesAction;
use App\Domain\Dispatch\Actions\StartDispatchAction;
use App\Domain\Dispatch\Events\WorkerAssigned;
use App\Domain\Dispatch\Events\WorkerOfferCreated;
use App\Domain\Dispatch\Events\WorkerOfferExpired;
use App\Domain\Dispatch\Jobs\DispatchBookingJob;
use App\Domain\Dispatch\Jobs\ExpireOfferJob;
use App\Domain\Dispatch\Models\BookingAssignment;
use App\Domain\ServiceExecution\Events\ServiceCompleted;
use App\Domain\ServiceExecution\Events\WorkerLocationUpdated;
use App\Domain\Worker\Models\WorkerProfile;
use App\Domain\Worker\Models\WorkerService;
use App\Domain\Zone\Models\ServiceZone;
use App\Enums\BookingAssignmentStatus;
use App\Enums\BookingItemType;
use App\Enums\BookingStatus;
use App\Enums\BookingType;
use App\Enums\ShiftBlockType;
use App\Enums\UserStatus;
use App\Enums\WorkerApprovalStatus;
use App\Enums\WorkerAvailabilityStatus;
use App\Enums\WorkerServiceEligibilityStatus;
use App\Models\User;
use Illuminate\Support\Facades\Event;
use Illuminate\Support\Facades\Queue;
use Illuminate\Validation\ValidationException;
use Laravel\Sanctum\Sanctum;

function seedDispatchContext(): array
{
    $zone = ServiceZone::factory()->create([
        'name' => 'Central Zone',
        'code' => 'CNT-'.fake()->unique()->numberBetween(100, 999),
        'center_latitude' => '27.7172000',
        'center_longitude' => '85.3240000',
        'dispatch_radius_km' => 15.00,
    ]);

    $category = ServiceCategory::query()->create([
        'name' => 'Home Cleaning',
        'slug' => 'home-cleaning-'.fake()->unique()->numberBetween(100, 999),
        'is_active' => true,
        'display_order' => 1,
    ]);

    $service = Service::query()->create([
        'category_id' => $category->id,
        'name' => 'Instant Express Clean',
        'slug' => 'instant-clean-'.fake()->unique()->numberBetween(100, 999),
        'base_price' => 500,
        'duration_minutes' => 60,
        'is_active' => true,
        'supports_instant' => true,
        'supports_scheduled' => true,
    ]);

    $customer = User::factory()->create();
    $address = UserAddress::factory()->create([
        'user_id' => $customer->id,
        'zone_id' => $zone->id,
        'latitude' => '27.7172000',
        'longitude' => '85.3240000',
    ]);

    return compact('zone', 'service', 'customer', 'address');
}

function createWorkerWithService(
    ServiceZone $zone,
    Service $service,
    float $lat = 27.7180,
    float $lng = 85.3245,
    WorkerApprovalStatus $approval = WorkerApprovalStatus::Approved,
    WorkerAvailabilityStatus $availability = WorkerAvailabilityStatus::Online,
    float $rating = 4.8,
): WorkerProfile {
    $user = User::factory()->create(['status' => UserStatus::Active]);

    /** @var WorkerProfile $worker */
    $worker = WorkerProfile::factory()->create([
        'user_id' => $user->id,
        'home_zone_id' => $zone->id,
        'approval_status' => $approval,
        'availability_status' => $availability,
        'rating_average' => $rating,
        'current_latitude' => number_format($lat, 7, '.', ''),
        'current_longitude' => number_format($lng, 7, '.', ''),
        'location_updated_at' => now(),
    ]);

    WorkerService::query()->create([
        'worker_id' => $worker->id,
        'service_id' => $service->id,
        'eligibility_status' => WorkerServiceEligibilityStatus::Approved,
        'approved_at' => now(),
    ]);

    return $worker->fresh('user');
}

function createInstantBooking(array $ctx, BookingStatus $status = BookingStatus::Pending): Booking
{
    /** @var Booking $booking */
    $booking = Booking::factory()->create([
        'customer_id' => $ctx['customer']->id,
        'address_id' => $ctx['address']->id,
        'zone_id' => $ctx['zone']->id,
        'booking_type' => BookingType::Instant,
        'status' => $status,
        'scheduled_start_at' => now()->addMinutes(20),
        'scheduled_end_at' => now()->addMinutes(80),
        'duration_minutes' => 60,
        'address_snapshot' => [
            'label' => 'Home',
            'address_text' => $ctx['address']->address_text,
            'latitude' => (float) $ctx['address']->latitude,
            'longitude' => (float) $ctx['address']->longitude,
        ],
    ]);

    BookingItem::query()->create([
        'booking_id' => $booking->id,
        'item_type' => BookingItemType::Package,
        'service_id' => $ctx['service']->id,
        'name_snapshot' => $ctx['service']->name,
        'duration_minutes' => 60,
        'unit_price' => 500,
        'quantity' => 1,
        'total_price' => 500,
    ]);

    return $booking;
}

it('allows approved workers to toggle availability and update GPS location', function () {
    Event::fake([WorkerLocationUpdated::class]);

    $ctx = seedDispatchContext();
    $approvedWorker = createWorkerWithService(
        $ctx['zone'],
        $ctx['service'],
        availability: WorkerAvailabilityStatus::Offline,
    );

    Sanctum::actingAs($approvedWorker->user);

    $this->postJson('/api/v1/worker/availability/online')
        ->assertOk()
        ->assertJsonPath('data.availability_status', 'online');

    $this->postJson('/api/v1/worker/location', [
        'latitude' => 27.7175,
        'longitude' => 85.3242,
        'accuracy_m' => 12,
    ])
        ->assertOk()
        ->assertJsonPath('data.location_accuracy_m', 12);

    $this->postJson('/api/v1/worker/availability/offline')
        ->assertOk()
        ->assertJsonPath('data.availability_status', 'offline');

    $unapprovedWorker = createWorkerWithService(
        $ctx['zone'],
        $ctx['service'],
        approval: WorkerApprovalStatus::Pending,
        availability: WorkerAvailabilityStatus::Offline,
    );

    Sanctum::actingAs($unapprovedWorker->user);

    $this->postJson('/api/v1/worker/availability/online')
        ->assertUnprocessable();
});

it('filters eligible workers and ranks closer higher-rated candidates first', function () {
    $ctx = seedDispatchContext();
    $booking = createInstantBooking($ctx, BookingStatus::Searching);

    $nearBest = createWorkerWithService($ctx['zone'], $ctx['service'], 27.7173, 85.3241, rating: 4.9);
    $farther = createWorkerWithService($ctx['zone'], $ctx['service'], 27.7300, 85.3350, rating: 4.2);
    $blocked = createWorkerWithService($ctx['zone'], $ctx['service'], 27.7172, 85.3240, rating: 5.0);
    createWorkerWithService($ctx['zone'], $ctx['service'], 27.7172, 85.3240, availability: WorkerAvailabilityStatus::Offline);

    WorkerShiftBlock::query()->create([
        'worker_id' => $blocked->id,
        'start_at' => $booking->scheduled_start_at->copy()->subMinutes(15),
        'end_at' => $booking->scheduled_end_at->copy()->addMinutes(15),
        'block_type' => ShiftBlockType::Break,
    ]);

    $eligible = app(FindEligibleWorkersAction::class)->execute($booking, 6.0);
    $ranked = app(RankCandidatesAction::class)->execute($eligible, 6.0);

    expect($ranked->pluck('worker.id')->all())->toBe([
        $nearBest->id,
        $farther->id,
    ]);
});

it('runs sequential dispatch, expires timed-out offers, retries next worker, and fails when exhausted', function () {
    Event::fake([WorkerOfferCreated::class, WorkerOfferExpired::class]);
    Queue::fake();

    $ctx = seedDispatchContext();
    $booking = createInstantBooking($ctx, BookingStatus::Pending);

    $worker1 = createWorkerWithService($ctx['zone'], $ctx['service'], 27.7173, 85.3241, rating: 4.9);
    $worker2 = createWorkerWithService($ctx['zone'], $ctx['service'], 27.7210, 85.3270, rating: 4.5);

    app(StartDispatchAction::class)->execute($booking);
    $booking->refresh();
    expect($booking->status)->toBe(BookingStatus::Searching);

    Queue::assertPushed(DispatchBookingJob::class);

    app(DispatchBookingJob::class, ['bookingId' => $booking->id, 'round' => 1])->handle(
        app(FindEligibleWorkersAction::class),
        app(RankCandidatesAction::class),
        app(CreateWorkerOfferAction::class),
        app(TransitionBookingStatusAction::class),
    );

    /** @var BookingAssignment $offer1 */
    $offer1 = BookingAssignment::query()->where('booking_id', $booking->id)->firstOrFail();
    expect($offer1->worker_id)->toBe($worker1->id);
    expect($offer1->status)->toBe(BookingAssignmentStatus::Offered);
    Event::assertDispatched(WorkerOfferCreated::class);

    $this->travel(30)->seconds();

    app(ExpireOfferJob::class, ['assignmentId' => $offer1->id])->handle(
        app(ExpireWorkerOfferAction::class),
    );

    $offer1->refresh();
    expect($offer1->status)->toBe(BookingAssignmentStatus::Expired);
    Event::assertDispatched(WorkerOfferExpired::class);

    app(DispatchBookingJob::class, ['bookingId' => $booking->id, 'round' => 1])->handle(
        app(FindEligibleWorkersAction::class),
        app(RankCandidatesAction::class),
        app(CreateWorkerOfferAction::class),
        app(TransitionBookingStatusAction::class),
    );

    /** @var BookingAssignment $offer2 */
    $offer2 = BookingAssignment::query()
        ->where('booking_id', $booking->id)
        ->where('worker_id', $worker2->id)
        ->firstOrFail();
    expect($offer2->status)->toBe(BookingAssignmentStatus::Offered);

    Sanctum::actingAs($worker2->user);
    $this->postJson("/api/v1/worker/offers/{$offer2->id}/decline", [
        'reason' => 'Too far',
    ])->assertOk();

    // Exhaust remaining rounds -> Failed
    app(DispatchBookingJob::class, ['bookingId' => $booking->id, 'round' => 3])->handle(
        app(FindEligibleWorkersAction::class),
        app(RankCandidatesAction::class),
        app(CreateWorkerOfferAction::class),
        app(TransitionBookingStatusAction::class),
    );

    expect($booking->fresh()->status)->toBe(BookingStatus::Failed);
});

it('offers the booking to a customer-preferred worker when eligible', function () {
    Queue::fake();
    Event::fake([WorkerOfferCreated::class]);

    $ctx = seedDispatchContext();
    $booking = createInstantBooking($ctx, BookingStatus::Searching);

    // Top-ranked by proximity/rating, but not preferred.
    $topRanked = createWorkerWithService($ctx['zone'], $ctx['service'], 27.7173, 85.3241, rating: 4.9);
    // Preferred worker: farther and lower-rated, so ranking alone would not pick them.
    $preferred = createWorkerWithService($ctx['zone'], $ctx['service'], 27.7290, 85.3330, rating: 4.0);

    $booking->update(['preferred_worker_id' => $preferred->id]);

    app(DispatchBookingJob::class, ['bookingId' => $booking->id, 'round' => 1])->handle(
        app(FindEligibleWorkersAction::class),
        app(RankCandidatesAction::class),
        app(CreateWorkerOfferAction::class),
        app(TransitionBookingStatusAction::class),
    );

    /** @var BookingAssignment $offer */
    $offer = BookingAssignment::query()->where('booking_id', $booking->id)->firstOrFail();

    expect($offer->worker_id)->toBe($preferred->id)
        ->and($offer->status)->toBe(BookingAssignmentStatus::Offered)
        ->and($topRanked->id)->not->toBe($offer->worker_id);
});

it('prevents double accept, overlapping booking assignment, and cancel-vs-accept races', function () {
    Event::fake([WorkerAssigned::class]);
    Queue::fake();

    $ctx = seedDispatchContext();
    $worker = createWorkerWithService($ctx['zone'], $ctx['service']);

    $bookingA = createInstantBooking($ctx, BookingStatus::Searching);
    $offerA = app(CreateWorkerOfferAction::class)->execute(
        $bookingA,
        $worker,
        1,
        150,
        0.95,
    );

    Sanctum::actingAs($worker->user);
    $this->postJson("/api/v1/worker/offers/{$offerA->id}/accept")
        ->assertOk()
        ->assertJsonPath('data.status', 'accepted');

    Event::assertDispatched(WorkerAssigned::class);

    // Second accept on same offer fails
    $this->postJson("/api/v1/worker/offers/{$offerA->id}/accept")
        ->assertUnprocessable();

    // Overlapping booking offer cannot be accepted by busy worker
    $bookingB = createInstantBooking($ctx, BookingStatus::Searching);
    $offerB = app(CreateWorkerOfferAction::class)->execute(
        $bookingB,
        $worker,
        1,
        150,
        0.95,
    );

    expect(fn () => app(AcceptWorkerOfferAction::class)->execute($offerB, $worker))
        ->toThrow(ValidationException::class);

    // Cancel vs accept race: customer cancels searching booking before worker accepts
    $worker2 = createWorkerWithService($ctx['zone'], $ctx['service']);
    $bookingC = createInstantBooking($ctx, BookingStatus::Searching);
    $offerC = app(CreateWorkerOfferAction::class)->execute(
        $bookingC,
        $worker2,
        1,
        150,
        0.95,
    );

    app(CancelBookingAction::class)->execute(
        $bookingC,
        $ctx['customer'],
        'customer',
        'changed_mind',
    );

    Sanctum::actingAs($worker2->user);
    $this->postJson("/api/v1/worker/offers/{$offerC->id}/accept")
        ->assertUnprocessable();
});

it('completes full service execution lifecycle and enforces customer tracking visibility', function () {
    Event::fake([WorkerAssigned::class, WorkerLocationUpdated::class, ServiceCompleted::class]);
    Queue::fake();

    $ctx = seedDispatchContext();
    $worker = createWorkerWithService($ctx['zone'], $ctx['service']);
    $booking = createInstantBooking($ctx, BookingStatus::Searching);

    $offer = app(CreateWorkerOfferAction::class)->execute(
        $booking,
        $worker,
        1,
        120,
        0.92,
    );

    Sanctum::actingAs($worker->user);
    $this->postJson("/api/v1/worker/offers/{$offer->id}/accept")->assertOk();

    $this->postJson("/api/v1/worker/bookings/{$booking->id}/arriving")
        ->assertOk()
        ->assertJsonPath('data.status', 'arriving');

    $this->postJson('/api/v1/worker/location', [
        'latitude' => 27.7174,
        'longitude' => 85.3243,
    ])->assertOk();
    Event::assertDispatched(WorkerLocationUpdated::class);

    // Customer sees live worker coordinates while arriving
    Sanctum::actingAs($ctx['customer']);
    $this->getJson("/api/v1/bookings/{$booking->id}/tracking")
        ->assertOk()
        ->assertJsonPath('data.status', 'arriving')
        ->assertJsonPath('data.worker.id', $worker->id)
        ->assertJsonPath('data.worker.current_latitude', 27.7174);

    // Unrelated customer cannot view tracking
    $otherCustomer = User::factory()->create();
    Sanctum::actingAs($otherCustomer);
    $this->getJson("/api/v1/bookings/{$booking->id}/tracking")->assertForbidden();

    // Continue execution as worker
    Sanctum::actingAs($worker->user);
    $this->postJson("/api/v1/worker/bookings/{$booking->id}/arrived")
        ->assertOk()
        ->assertJsonPath('data.status', 'arrived');

    Sanctum::actingAs($ctx['customer']);
    $bookingDetail = $this->getJson("/api/v1/bookings/{$booking->id}")
        ->assertOk()
        ->assertJsonStructure(['data' => ['verification' => ['start_code']]]);
    $startCode = $bookingDetail->json('data.verification.start_code');

    Sanctum::actingAs($worker->user);
    $this->postJson("/api/v1/worker/bookings/{$booking->id}/start", ['code' => $startCode])
        ->assertOk()
        ->assertJsonPath('data.status', 'in_progress');

    Sanctum::actingAs($ctx['customer']);
    $bookingDetail = $this->getJson("/api/v1/bookings/{$booking->id}")
        ->assertOk()
        ->assertJsonStructure(['data' => ['verification' => ['completion_code']]]);
    $completionCode = $bookingDetail->json('data.verification.completion_code');

    Sanctum::actingAs($worker->user);
    $this->postJson("/api/v1/worker/bookings/{$booking->id}/complete", [
        'completion_code' => $completionCode,
        'checklist_snapshot' => [['item' => 'Kitchen', 'done' => true]],
    ])
        ->assertOk()
        ->assertJsonPath('data.status', 'completed');

    Event::assertDispatched(ServiceCompleted::class);
    expect($worker->fresh()->availability_status)->toBe(WorkerAvailabilityStatus::Online);

    // Customer tracking hides live coordinates after completion
    Sanctum::actingAs($ctx['customer']);
    $this->getJson("/api/v1/bookings/{$booking->id}/tracking")
        ->assertOk()
        ->assertJsonPath('data.status', 'completed')
        ->assertJsonPath('data.worker.current_latitude', null);
});

it('requires a valid start code and locks after five wrong attempts', function () {
    Queue::fake();

    $ctx = seedDispatchContext();
    $worker = createWorkerWithService($ctx['zone'], $ctx['service']);
    $booking = createInstantBooking($ctx, BookingStatus::Searching);

    $offer = app(CreateWorkerOfferAction::class)->execute($booking, $worker, 1, 120, 0.92);
    Sanctum::actingAs($worker->user);
    $this->postJson("/api/v1/worker/offers/{$offer->id}/accept")->assertOk();
    $this->postJson("/api/v1/worker/bookings/{$booking->id}/arriving")->assertOk();
    $this->postJson("/api/v1/worker/bookings/{$booking->id}/arrived")->assertOk();

    $this->postJson("/api/v1/worker/bookings/{$booking->id}/start")
        ->assertUnprocessable()
        ->assertJsonValidationErrors(['code']);

    for ($attempt = 1; $attempt <= 5; $attempt++) {
        $response = $this->postJson("/api/v1/worker/bookings/{$booking->id}/start", [
            'code' => '0001',
        ]);

        if ($attempt < 5) {
            $response->assertUnprocessable();
        } else {
            $response->assertStatus(429);
        }
    }
});

it('rejects an expired start code and never exposes verification codes to workers', function () {
    Queue::fake();

    $ctx = seedDispatchContext();
    $worker = createWorkerWithService($ctx['zone'], $ctx['service']);
    $booking = createInstantBooking($ctx, BookingStatus::Searching);
    $offer = app(CreateWorkerOfferAction::class)->execute($booking, $worker, 1, 120, 0.92);

    Sanctum::actingAs($worker->user);
    $this->postJson("/api/v1/worker/offers/{$offer->id}/accept")->assertOk();
    $this->postJson("/api/v1/worker/bookings/{$booking->id}/arriving")->assertOk();
    $this->postJson("/api/v1/worker/bookings/{$booking->id}/arrived")->assertOk();

    $booking->update(['start_code_expires_at' => now()->subMinute()]);
    Sanctum::actingAs($worker->user);
    $this->postJson("/api/v1/worker/bookings/{$booking->id}/start", ['code' => '4821'])
        ->assertUnprocessable()
        ->assertJsonValidationErrors(['start_code_expired']);

    $this->getJson("/api/v1/worker/bookings/{$booking->id}")
        ->assertOk()
        ->assertJsonMissingPath('data.verification');

    Sanctum::actingAs($ctx['customer']);
    $this->getJson('/api/v1/bookings')
        ->assertOk()
        ->assertJsonPath('data.0.verification', null);
});

it('returns customer and address details to assigned workers and assigned worker details to customers', function () {
    Queue::fake();

    $ctx = seedDispatchContext();
    $ctx['address']->update([
        'address_text' => '12, 4th Cross',
        'instructions' => 'Gate code 4412',
    ]);
    $ctx['customer']->update(['name' => 'Asha R.']);
    $worker = createWorkerWithService($ctx['zone'], $ctx['service']);
    $booking = createInstantBooking($ctx, BookingStatus::Searching);
    $offer = app(CreateWorkerOfferAction::class)->execute($booking, $worker, 1, 120, 0.92);

    Sanctum::actingAs($worker->user);
    $this->postJson("/api/v1/worker/offers/{$offer->id}/accept")->assertOk();

    $this->getJson('/api/v1/worker/bookings')
        ->assertOk()
        ->assertJsonPath('data.0.customer.display_name', 'Asha R.')
        ->assertJsonPath('data.0.address.line1', '12, 4th Cross')
        ->assertJsonPath('data.0.address.access_notes', null);

    $this->getJson("/api/v1/worker/bookings/{$booking->id}")
        ->assertOk()
        ->assertJsonPath('data.address.access_notes', 'Gate code 4412')
        ->assertJsonPath('data.contact_policy.chat_only', true);

    Sanctum::actingAs($ctx['customer']);
    $this->getJson("/api/v1/bookings/{$booking->id}")
        ->assertOk()
        ->assertJsonPath('data.worker.id', $worker->id)
        ->assertJsonPath('data.worker.name', $worker->display_name);
});

it('exposes public approved worker profile and paginated reviews', function () {
    $ctx = seedDispatchContext();
    $worker = createWorkerWithService($ctx['zone'], $ctx['service']);

    $this->getJson("/api/v1/workers/{$worker->id}/profile")
        ->assertOk()
        ->assertJsonPath('data.id', $worker->id)
        ->assertJsonPath('data.rating', 4.8);

    $this->getJson("/api/v1/workers/{$worker->id}/reviews?per_page=20")
        ->assertOk()
        ->assertJsonPath('meta.per_page', 20);
});

it('requires the completion code before completing a job', function () {
    Queue::fake();

    $ctx = seedDispatchContext();
    $worker = createWorkerWithService($ctx['zone'], $ctx['service']);
    $booking = createInstantBooking($ctx, BookingStatus::Searching);
    $offer = app(CreateWorkerOfferAction::class)->execute($booking, $worker, 1, 120, 0.92);

    Sanctum::actingAs($worker->user);
    $this->postJson("/api/v1/worker/offers/{$offer->id}/accept")->assertOk();
    $this->postJson("/api/v1/worker/bookings/{$booking->id}/arriving")->assertOk();
    $this->postJson("/api/v1/worker/bookings/{$booking->id}/arrived")->assertOk();

    Sanctum::actingAs($ctx['customer']);
    $startDetail = $this->getJson("/api/v1/bookings/{$booking->id}")
        ->assertOk();
    $startCode = $startDetail->json('data.verification.start_code');

    Sanctum::actingAs($worker->user);
    $this->postJson("/api/v1/worker/bookings/{$booking->id}/start", ['code' => $startCode])
        ->assertOk();

    $this->postJson("/api/v1/worker/bookings/{$booking->id}/complete", [
        'completion_code' => '0001',
    ])->assertUnprocessable();

    expect($booking->fresh()->status)->toBe(BookingStatus::InProgress);

    Sanctum::actingAs($ctx['customer']);
    $completionDetail = $this->getJson("/api/v1/bookings/{$booking->id}")
        ->assertOk();
    $completionCode = $completionDetail->json('data.verification.completion_code');

    Sanctum::actingAs($worker->user);
    $this->postJson("/api/v1/worker/bookings/{$booking->id}/complete", [
        'completion_code' => $completionCode,
        'checklist_snapshot' => [['item' => 'Kitchen', 'done' => true]],
    ])
        ->assertOk()
        ->assertJsonPath('data.status', 'completed');

    expect($booking->fresh()->status)->toBe(BookingStatus::Completed);
});
