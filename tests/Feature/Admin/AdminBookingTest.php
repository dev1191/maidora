<?php

use App\Domain\Booking\Models\Booking;
use App\Domain\Identity\Support\PermissionCatalog;
use App\Enums\BookingStatus;
use App\Jobs\SendTemplatedNotificationJob;
use Illuminate\Support\Facades\Queue;

test('authorized staff can view and cancel bookings while unauthorized roles receive 403', function () {
    $dispatcher = createStaffUser(PermissionCatalog::ROLE_DISPATCHER);
    $verifier = createStaffUser(PermissionCatalog::ROLE_WORKER_VERIFIER);

    $booking = Booking::factory()->create(['status' => BookingStatus::Pending]);

    $this->actingAs($verifier)
        ->get(route('admin.bookings.index'))
        ->assertForbidden();

    $this->actingAs($dispatcher)
        ->get(route('admin.bookings.index'))
        ->assertOk();

    $this->actingAs($dispatcher)
        ->get(route('admin.bookings.show', $booking))
        ->assertOk();

    $this->actingAs($dispatcher)
        ->post(route('admin.bookings.cancel', $booking), [
            'reason_code' => 'ops_cancelled',
            'note' => 'Customer requested via phone',
        ])
        ->assertRedirect()
        ->assertSessionHasNoErrors();

    expect($booking->fresh()->status)->toBe(BookingStatus::Cancelled);
    expect($booking->statusHistory()->where('to_status', BookingStatus::Cancelled->value)->exists())->toBeTrue();
});

test('cancelling a booking notifies the customer with a human-readable reason', function () {
    Queue::fake();

    $dispatcher = createStaffUser(PermissionCatalog::ROLE_DISPATCHER);
    $booking = Booking::factory()->create(['status' => BookingStatus::Pending]);

    $this->actingAs($dispatcher)
        ->post(route('admin.bookings.cancel', $booking), [
            'reason_code' => 'no_worker_available',
        ])
        ->assertRedirect()
        ->assertSessionHasNoErrors();

    Queue::assertPushed(SendTemplatedNotificationJob::class, function (SendTemplatedNotificationJob $job) use ($booking): bool {
        return $job->templateKey === 'booking.cancelled'
            && $job->userId === $booking->customer_id
            && ($job->data['reason'] ?? null) === 'No worker available';
    });

    Queue::assertPushed(SendTemplatedNotificationJob::class, function (SendTemplatedNotificationJob $job) use ($booking): bool {
        return $job->templateKey === 'booking.cancelled_push'
            && $job->userId === $booking->customer_id
            && ($job->data['reason'] ?? null) === 'No worker available';
    });
});
