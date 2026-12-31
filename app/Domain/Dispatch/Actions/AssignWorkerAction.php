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
use App\Jobs\SendTemplatedNotificationJob;
use App\Models\User;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class AssignWorkerAction
{
    public function __construct(
        private readonly TransitionBookingStatusAction $transitionBookingStatus,
    ) {}

    public function execute(
        Booking $booking,
        WorkerProfile $worker,
        User $admin,
        ?string $overrideReason = null,
    ): Booking {
        /** @var array{booking: Booking, assignment: BookingAssignment} $result */
        $result = Cache::lock("dispatch:booking:{$booking->id}", 10)
            ->block(5, function () use ($booking, $worker, $admin, $overrideReason): array {
                return DB::transaction(function () use ($booking, $worker, $admin, $overrideReason): array {
                    /** @var Booking|null $lockedBooking */
                    $lockedBooking = Booking::query()
                        ->whereKey($booking->id)
                        ->lockForUpdate()
                        ->first();

                    if ($lockedBooking === null || ! in_array($lockedBooking->status, [
                        BookingStatus::Pending,
                        BookingStatus::Searching,
                        BookingStatus::Assigned,
                    ], true)) {
                        throw ValidationException::withMessages([
                            'booking' => ['Booking cannot be manually assigned in its current status.'],
                        ]);
                    }

                    /** @var WorkerProfile|null $lockedWorker */
                    $lockedWorker = WorkerProfile::query()
                        ->with('user')
                        ->whereKey($worker->id)
                        ->lockForUpdate()
                        ->first();

                    if (
                        $lockedWorker === null
                        || $lockedWorker->approval_status !== WorkerApprovalStatus::Approved
                        || $lockedWorker->user === null
                        || $lockedWorker->user->status !== UserStatus::Active
                    ) {
                        throw ValidationException::withMessages([
                            'worker_id' => ['Selected worker must be approved and active.'],
                        ]);
                    }

                    $hasConflict = BookingAssignment::query()
                        ->where('worker_id', $lockedWorker->id)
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

                    BookingAssignment::query()
                        ->where('booking_id', $lockedBooking->id)
                        ->whereIn('status', [
                            BookingAssignmentStatus::Offered->value,
                            BookingAssignmentStatus::Assigned->value,
                            BookingAssignmentStatus::Accepted->value,
                        ])
                        ->update([
                            'status' => BookingAssignmentStatus::Cancelled,
                            'responded_at' => $now,
                        ]);

                    /** @var BookingAssignment $assignment */
                    $assignment = BookingAssignment::query()->create([
                        'booking_id' => $lockedBooking->id,
                        'worker_id' => $lockedWorker->id,
                        'status' => BookingAssignmentStatus::Assigned,
                        'offer_round' => 0,
                        'offer_token' => Str::uuid()->toString(),
                        'offered_at' => $now,
                        'expires_at' => $now->copy()->addMinutes(5),
                        'responded_at' => $now,
                        'assigned_at' => $now,
                        'assignment_type' => AssignmentType::Manual,
                        'assigned_by' => $admin->id,
                        'override_reason' => $overrideReason,
                    ]);

                    if ($lockedBooking->status === BookingStatus::Pending) {
                        $lockedBooking = $this->transitionBookingStatus->execute(
                            booking: $lockedBooking,
                            toStatus: BookingStatus::Searching,
                            actorType: 'admin',
                            actorId: $admin->id,
                            reasonCode: 'manual_dispatch_started',
                        );
                    }

                    if ($lockedBooking->status === BookingStatus::Searching) {
                        $lockedBooking = $this->transitionBookingStatus->execute(
                            booking: $lockedBooking,
                            toStatus: BookingStatus::Assigned,
                            actorType: 'admin',
                            actorId: $admin->id,
                            reasonCode: 'manual_assignment',
                            metadata: [
                                'worker_id' => $lockedWorker->id,
                                'assignment_id' => $assignment->id,
                                'override_reason' => $overrideReason,
                            ],
                        );
                    }

                    if ($lockedBooking->booking_type === BookingType::Instant) {
                        $lockedWorker->update([
                            'availability_status' => WorkerAvailabilityStatus::Busy,
                        ]);
                    }

                    ServiceExecution::query()->updateOrCreate(
                        ['booking_id' => $lockedBooking->id],
                        ['worker_id' => $lockedWorker->id],
                    );

                    activity()
                        ->performedOn($lockedBooking)
                        ->causedBy($admin)
                        ->withProperties([
                            'worker_id' => $lockedWorker->id,
                            'assignment_id' => $assignment->id,
                            'override_reason' => $overrideReason,
                        ])
                        ->log('booking.manual_worker_assigned');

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

        if ($result['booking']->customer_id) {
            SendTemplatedNotificationJob::dispatch(
                userId: $result['booking']->customer_id,
                templateKey: 'booking.worker_assigned_push',
                data: [
                    'worker_name' => $worker->user->name ?? 'Professional',
                    'booking_number' => $result['booking']->booking_number,
                ],
                pushData: ['booking_id' => (string) $result['booking']->id],
            );
        }

        if ($worker->user_id) {
            SendTemplatedNotificationJob::dispatch(
                userId: $worker->user_id,
                templateKey: 'worker.offer_received',
                data: [
                    'booking_number' => $result['booking']->booking_number,
                ],
                pushData: [
                    'assignment_id' => (string) $result['assignment']->id,
                    'booking_id' => (string) $result['booking']->id,
                ],
            );
        }

        return $result['booking'];
    }
}
