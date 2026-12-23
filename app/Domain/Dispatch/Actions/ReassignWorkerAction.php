<?php

namespace App\Domain\Dispatch\Actions;

use App\Domain\Booking\Actions\TransitionBookingStatusAction;
use App\Domain\Booking\Models\Booking;
use App\Domain\Dispatch\Events\WorkerAssigned;
use App\Domain\Dispatch\Models\BookingAssignment;
use App\Domain\ServiceExecution\Models\ServiceExecution;
use App\Domain\Worker\Models\WorkerProfile;
use App\Enums\AssignmentType;
use App\Enums\BookingAssignmentStatus;
use App\Enums\BookingStatus;
use App\Enums\BookingType;
use App\Enums\UserStatus;
use App\Enums\WorkerApprovalStatus;
use App\Enums\WorkerAvailabilityStatus;
use App\Events\DispatchUpdated;
use App\Models\User;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class ReassignWorkerAction
{
    public function __construct(
        private readonly TransitionBookingStatusAction $transitionBookingStatus,
    ) {}

    public function execute(
        Booking $booking,
        WorkerProfile $newWorker,
        User $admin,
        string $reason,
    ): Booking {
        $trimmedReason = trim($reason);
        if ($trimmedReason === '') {
            throw ValidationException::withMessages([
                'override_reason' => ['An audit reason is required to reassign a booking.'],
            ]);
        }

        /** @var array{booking: Booking, assignment: BookingAssignment} $result */
        $result = Cache::lock("dispatch:booking:{$booking->id}", 10)
            ->block(5, function () use ($booking, $newWorker, $admin, $trimmedReason): array {
                return DB::transaction(function () use ($booking, $newWorker, $admin, $trimmedReason): array {
                    /** @var Booking|null $lockedBooking */
                    $lockedBooking = Booking::query()
                        ->whereKey($booking->id)
                        ->lockForUpdate()
                        ->first();

                    if ($lockedBooking === null || ! in_array($lockedBooking->status, [
                        BookingStatus::Assigned,
                        BookingStatus::Accepted,
                    ], true)) {
                        throw ValidationException::withMessages([
                            'booking' => ['Only assigned or accepted bookings can be reassigned.'],
                        ]);
                    }

                    /** @var WorkerProfile|null $lockedNewWorker */
                    $lockedNewWorker = WorkerProfile::query()
                        ->with('user')
                        ->whereKey($newWorker->id)
                        ->lockForUpdate()
                        ->first();

                    if (
                        $lockedNewWorker === null
                        || $lockedNewWorker->approval_status !== WorkerApprovalStatus::Approved
                        || $lockedNewWorker->user === null
                        || $lockedNewWorker->user->status !== UserStatus::Active
                    ) {
                        throw ValidationException::withMessages([
                            'worker_id' => ['Selected worker must be approved and active.'],
                        ]);
                    }

                    $hasConflict = BookingAssignment::query()
                        ->where('worker_id', $lockedNewWorker->id)
                        ->where('booking_id', '!=', $lockedBooking->id)
                        ->whereIn('status', [
                            BookingAssignmentStatus::Accepted->value,
                            BookingAssignmentStatus::Assigned->value,
                        ])
                        ->whereHas('booking', function ($query) use ($lockedBooking): void {
                            $query
                                ->whereNotIn('status', [
                                    BookingStatus::Cancelled->value,
                                    BookingStatus::Failed->value,
                                    BookingStatus::Completed->value,
                                ])
                                ->where('scheduled_start_at', '<', $lockedBooking->scheduled_end_at)
                                ->where('scheduled_end_at', '>', $lockedBooking->scheduled_start_at);
                        })
                        ->exists();

                    if ($hasConflict) {
                        throw ValidationException::withMessages([
                            'worker_id' => ['Selected worker has a conflicting active booking.'],
                        ]);
                    }

                    $now = now();

                    $previousAssignments = BookingAssignment::query()
                        ->where('booking_id', $lockedBooking->id)
                        ->whereIn('status', [
                            BookingAssignmentStatus::Offered->value,
                            BookingAssignmentStatus::Assigned->value,
                            BookingAssignmentStatus::Accepted->value,
                        ])
                        ->get();

                    $previousWorkerIds = $previousAssignments
                        ->pluck('worker_id')
                        ->unique()
                        ->values()
                        ->all();

                    BookingAssignment::query()
                        ->whereIn('id', $previousAssignments->pluck('id'))
                        ->update([
                            'status' => BookingAssignmentStatus::Cancelled,
                            'responded_at' => $now,
                        ]);

                    if ($lockedBooking->booking_type === BookingType::Instant && $previousWorkerIds !== []) {
                        WorkerProfile::query()
                            ->whereIn('id', $previousWorkerIds)
                            ->where('id', '!=', $lockedNewWorker->id)
                            ->where('availability_status', WorkerAvailabilityStatus::Busy)
                            ->update([
                                'availability_status' => WorkerAvailabilityStatus::Online,
                            ]);
                    }

                    $lockedBooking = $this->transitionBookingStatus->execute(
                        booking: $lockedBooking,
                        toStatus: BookingStatus::Searching,
                        actorType: 'admin',
                        actorId: $admin->id,
                        reasonCode: 'manual_reassignment_released',
                        metadata: [
                            'previous_worker_ids' => $previousWorkerIds,
                            'override_reason' => $trimmedReason,
                        ],
                    );

                    /** @var BookingAssignment $assignment */
                    $assignment = BookingAssignment::query()->create([
                        'booking_id' => $lockedBooking->id,
                        'worker_id' => $lockedNewWorker->id,
                        'status' => BookingAssignmentStatus::Assigned,
                        'offer_round' => 0,
                        'offer_token' => Str::uuid()->toString(),
                        'offered_at' => $now,
                        'expires_at' => $now->copy()->addMinutes(5),
                        'responded_at' => $now,
                        'assigned_at' => $now,
                        'assignment_type' => AssignmentType::Manual,
                        'assigned_by' => $admin->id,
                        'override_reason' => $trimmedReason,
                    ]);

                    $lockedBooking = $this->transitionBookingStatus->execute(
                        booking: $lockedBooking,
                        toStatus: BookingStatus::Assigned,
                        actorType: 'admin',
                        actorId: $admin->id,
                        reasonCode: 'manual_reassignment',
                        metadata: [
                            'worker_id' => $lockedNewWorker->id,
                            'assignment_id' => $assignment->id,
                            'override_reason' => $trimmedReason,
                        ],
                    );

                    if ($lockedBooking->booking_type === BookingType::Instant) {
                        $lockedNewWorker->update([
                            'availability_status' => WorkerAvailabilityStatus::Busy,
                        ]);
                    }

                    ServiceExecution::query()->updateOrCreate(
                        ['booking_id' => $lockedBooking->id],
                        ['worker_id' => $lockedNewWorker->id],
                    );

                    activity()
                        ->performedOn($lockedBooking)
                        ->causedBy($admin)
                        ->withProperties([
                            'previous_worker_ids' => $previousWorkerIds,
                            'worker_id' => $lockedNewWorker->id,
                            'assignment_id' => $assignment->id,
                            'override_reason' => $trimmedReason,
                        ])
                        ->log('booking.manual_worker_reassigned');

                    return [
                        'booking' => $lockedBooking->fresh(['activeAssignment.worker', 'execution']),
                        'assignment' => $assignment,
                    ];
                });
            });

        WorkerAssigned::dispatch($result['booking'], $result['assignment']);

        try {
            DispatchUpdated::dispatch($result['booking']->id, $result['booking']->status->value);
        } catch (\Throwable) {
        }

        return $result['booking'];
    }
}
