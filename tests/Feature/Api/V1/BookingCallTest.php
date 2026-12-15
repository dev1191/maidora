<?php

use App\Domain\Booking\Models\Booking;
use App\Domain\Dispatch\Models\BookingAssignment;
use App\Domain\ServiceExecution\Models\Call;
use App\Domain\Worker\Models\WorkerProfile;
use App\Enums\AssignmentType;
use App\Enums\BookingAssignmentStatus;
use App\Enums\BookingStatus;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Support\Str;
use Laravel\Sanctum\Sanctum;

function makeP34Booking(): array
{
    $customer = User::factory()->phoneOnly()->create();
    $workerUser = User::factory()->phoneOnly()->create();
    $worker = WorkerProfile::factory()->for($workerUser, 'user')->approved()->create();

    $booking = Booking::factory()->create([
        'customer_id' => $customer->id,
        'status' => BookingStatus::Assigned,
    ]);

    $assignment = BookingAssignment::query()->create([
        'booking_id' => $booking->id,
        'worker_id' => $worker->id,
        'assignment_type' => AssignmentType::Automatic,
        'offer_token' => Str::random(64),
        'offered_at' => now(),
        'expires_at' => now()->addMinutes(10),
        'status' => BookingAssignmentStatus::Assigned,
        'assigned_at' => now(),
    ]);

    return compact('booking', 'customer', 'worker', 'workerUser', 'assignment');
}

test('customer can initiate call bridge and gets masked number', function () {
    $ctx = makeP34Booking();

    Sanctum::actingAs($ctx['customer']);

    $this->postJson("/api/v1/worker/bookings/{$ctx['booking']->id}/call")
        ->assertOk()
        ->assertJsonStructure([
            'data' => ['masked_number', 'expires_at'],
        ])
        ->assertJsonMissing(['data' => ['raw_phone', 'phone', 'counterparty_phone']]);

    $call = Call::query()->where('booking_id', $ctx['booking']->id)->first();
    expect($call)->not->toBeNull();
    expect($call->caller_id)->toBe($ctx['customer']->id);
    expect($call->counterparty_id)->toBe($ctx['workerUser']->id);
    expect($call->status)->toBe('initiated');
    expect($call->expires_at->isFuture())->toBeTrue();
});

test('worker can initiate call bridge and gets masked customer number', function () {
    $ctx = makeP34Booking();

    Sanctum::actingAs($ctx['workerUser']);

    $this->postJson("/api/v1/worker/bookings/{$ctx['booking']->id}/call")
        ->assertOk()
        ->assertJsonStructure([
            'data' => ['masked_number', 'expires_at'],
        ]);

    $call = Call::query()->where('booking_id', $ctx['booking']->id)->first();
    expect($call->caller_id)->toBe($ctx['workerUser']->id);
    expect($call->counterparty_id)->toBe($ctx['customer']->id);
});

test('non-participant cannot initiate call', function () {
    $ctx = makeP34Booking();
    $outsider = User::factory()->phoneOnly()->create();

    Sanctum::actingAs($outsider);

    $this->postJson("/api/v1/worker/bookings/{$ctx['booking']->id}/call")
        ->assertUnprocessable()
        ->assertJsonValidationErrors(['booking']);
});

test('call bridge is not available for completed bookings', function () {
    $ctx = makeP34Booking();
    $ctx['booking']->update(['status' => BookingStatus::Completed]);
    $ctx['assignment']->update(['status' => BookingAssignmentStatus::Completed]);

    Sanctum::actingAs($ctx['customer']);

    $this->postJson("/api/v1/worker/bookings/{$ctx['booking']->id}/call")
        ->assertUnprocessable()
        ->assertJsonValidationErrors(['booking']);
});

test('call rate limit is enforced per booking per hour', function () {
    $ctx = makeP34Booking();

    Sanctum::actingAs($ctx['customer']);

    // Create 5 calls manually to hit the limit
    for ($i = 0; $i < 5; $i++) {
        Call::query()->create([
            'booking_id' => $ctx['booking']->id,
            'caller_id' => $ctx['customer']->id,
            'counterparty_id' => $ctx['workerUser']->id,
            'masked_number' => '+977-***-****1234',
            'expires_at' => now()->addMinutes(30),
            'status' => 'initiated',
        ]);
    }

    $this->postJson("/api/v1/worker/bookings/{$ctx['booking']->id}/call")
        ->assertUnprocessable()
        ->assertJsonValidationErrors(['booking']);
});

test('masked number does not expose raw phone number', function () {
    $ctx = makeP34Booking();

    Sanctum::actingAs($ctx['customer']);

    $response = $this->postJson("/api/v1/worker/bookings/{$ctx['booking']->id}/call")
        ->assertOk();

    $maskedNumber = $response->json('data.masked_number');
    expect($maskedNumber)->not->toContain($ctx['workerUser']->phone);
    expect($maskedNumber)->toContain('***');
});

test('expires_at is in the future', function () {
    $ctx = makeP34Booking();

    Sanctum::actingAs($ctx['customer']);

    $response = $this->postJson("/api/v1/worker/bookings/{$ctx['booking']->id}/call")
        ->assertOk();

    $expiresAt = Carbon::parse($response->json('data.expires_at'));
    expect($expiresAt->isFuture())->toBeTrue();
    expect($expiresAt->diffInMinutes(now()))->toBeLessThanOrEqual(30);
});
