<?php

use App\Domain\Booking\Models\Booking;
use App\Domain\Booking\Models\BookingStatusHistory;
use App\Domain\Dispatch\Models\BookingAssignment;
use App\Domain\Worker\Models\WorkerProfile;
use App\Enums\BookingAssignmentStatus;
use App\Enums\BookingStatus;
use App\Models\User;
use Illuminate\Support\Str;
use Laravel\Sanctum\Sanctum;

function assignedWorkerBookingContext(BookingStatus $bookingStatus = BookingStatus::Assigned): array
{
    $workerUser = User::factory()->create();
    $worker = WorkerProfile::factory()->create(['user_id' => $workerUser->id]);
    $booking = Booking::factory()->create(['status' => $bookingStatus]);

    $assignment = BookingAssignment::query()->create([
        'booking_id' => $booking->id,
        'worker_id' => $worker->id,
        'status' => BookingAssignmentStatus::Accepted,
        'offer_round' => 1,
        'offer_token' => (string) Str::uuid(),
        'offered_at' => now()->subMinutes(5),
        'expires_at' => now()->addMinutes(10),
        'assigned_at' => now()->subMinutes(4),
    ]);

    return [
        'workerUser' => $workerUser,
        'worker' => $worker,
        'booking' => $booking,
        'assignment' => $assignment,
    ];
}

it('persists the assigned worker ETA on the assignment', function (): void {
    $ctx = assignedWorkerBookingContext();
    Sanctum::actingAs($ctx['workerUser']);

    $this->postJson("/api/v1/worker/bookings/{$ctx['booking']->id}/eta", [
        'eta_minutes' => 15,
    ])->assertOk()
        ->assertJsonPath('data.eta_minutes', 15)
        ->assertJsonPath('data.booking_id', $ctx['booking']->id);

    $assignment = $ctx['assignment']->fresh();

    expect($assignment->eta_minutes)->toBe(15)
        ->and($assignment->eta_updated_at)->not->toBeNull();
});

it('forbids a different worker from persisting ETA on someone else booking', function (): void {
    $ctx = assignedWorkerBookingContext();

    $otherUser = User::factory()->create();
    WorkerProfile::factory()->create(['user_id' => $otherUser->id]);
    Sanctum::actingAs($otherUser);

    $this->postJson("/api/v1/worker/bookings/{$ctx['booking']->id}/eta", [
        'eta_minutes' => 15,
    ])->assertForbidden();

    expect($ctx['assignment']->fresh()->eta_minutes)->toBeNull();
});

it('persists a worker no-show report with history entry', function (): void {
    $ctx = assignedWorkerBookingContext(BookingStatus::Arrived);
    Sanctum::actingAs($ctx['workerUser']);

    $this->postJson("/api/v1/worker/bookings/{$ctx['booking']->id}/no-show")
        ->assertOk()
        ->assertJsonPath('data.booking_id', $ctx['booking']->id)
        ->assertJsonPath('data.reported_by_worker_id', $ctx['worker']->id);

    $booking = $ctx['booking']->fresh();

    expect($booking->no_show_reported_at)->not->toBeNull()
        ->and($booking->no_show_reported_by)->toBe($ctx['worker']->id)
        ->and(BookingStatusHistory::query()
            ->where('booking_id', $booking->id)
            ->where('reason_code', 'no_show_reported')
            ->exists())->toBeTrue();
});

it('persists the customer coming acknowledgement', function (): void {
    $ctx = assignedWorkerBookingContext(BookingStatus::Arriving);

    Sanctum::actingAs($ctx['booking']->customer);

    $this->postJson("/api/v1/bookings/{$ctx['booking']->id}/coming")
        ->assertOk()
        ->assertJsonPath('data.booking_id', $ctx['booking']->id);

    expect($ctx['booking']->fresh()->customer_coming_acknowledged_at)->not->toBeNull();
});

it('forbids another customer from acknowledging someone else booking', function (): void {
    $ctx = assignedWorkerBookingContext(BookingStatus::Arriving);

    Sanctum::actingAs(User::factory()->create());

    $this->postJson("/api/v1/bookings/{$ctx['booking']->id}/coming")
        ->assertForbidden();

    expect($ctx['booking']->fresh()->customer_coming_acknowledged_at)->toBeNull();
});

it('stores the preferred worker from alternative and moves a pending booking to searching', function (): void {
    $preferred = WorkerProfile::factory()->create();
    $booking = Booking::factory()->create([
        'status' => BookingStatus::Pending,
        'scheduled_start_at' => now()->addDay(),
        'scheduled_end_at' => now()->addDay()->addHour(),
    ]);

    Sanctum::actingAs($booking->customer);

    $this->postJson("/api/v1/bookings/{$booking->id}/alternative", [
        'preferred_worker_id' => $preferred->id,
        'scheduled_start_at' => now()->addDays(2)->toDateTimeString(),
    ])->assertOk()
        ->assertJsonPath('data.status', 'searching')
        ->assertJsonPath('data.preferred_worker_id', $preferred->id);

    $booking->refresh();

    expect($booking->status)->toBe(BookingStatus::Searching)
        ->and($booking->preferred_worker_id)->toBe($preferred->id)
        ->and(BookingStatusHistory::query()
            ->where('booking_id', $booking->id)
            ->where('reason_code', 'alternative_requested')
            ->exists())->toBeTrue();
});
