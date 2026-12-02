<?php

use App\Domain\Booking\Models\Booking;
use App\Domain\Identity\Support\PermissionCatalog;
use App\Enums\BookingStatus;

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
