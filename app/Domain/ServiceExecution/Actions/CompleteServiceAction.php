<?php

namespace App\Domain\ServiceExecution\Actions;

use App\Domain\Booking\Actions\TransitionBookingStatusAction;
use App\Domain\Booking\Models\Booking;
use App\Domain\Compensation\Actions\CalculateBookingEarningAction;
use App\Domain\ServiceExecution\Events\ServiceCompleted;
use App\Domain\ServiceExecution\Models\ServiceExecution;
use App\Domain\ServiceExecution\Services\BookingVerificationService;
use App\Domain\ServiceExecution\Services\ExecutionGuard;
use App\Domain\Worker\Models\WorkerProfile;
use App\Enums\BookingAssignmentStatus;
use App\Enums\BookingStatus;
use App\Enums\WorkerAvailabilityStatus;
use Illuminate\Support\Facades\DB;

class CompleteServiceAction
{
    public function __construct(
        private readonly ExecutionGuard $guard,
        private readonly TransitionBookingStatusAction $transitionBookingStatus,
        private readonly BookingVerificationService $verification,
    ) {}

    /**
     * @param  array<int, mixed>|null  $checklistSnapshot
     * @param  array<int, string>|null  $proofPaths
     */
    public function execute(
        Booking $booking,
        WorkerProfile $worker,
        ?array $checklistSnapshot = null,
        ?array $proofPaths = null,
        ?string $completionCode = null,
    ): Booking {
        $assignment = $this->guard->requireActiveAssignment($booking, $worker);
        $this->verification->validateCompletionCode($booking, (string) $completionCode);

        if ($booking->status === BookingStatus::Completed) {
            return $booking->fresh(['activeAssignment.worker', 'execution']);
        }

        /** @var array{booking: Booking, execution: ServiceExecution} $result */
        $result = DB::transaction(function () use (
            $booking,
            $worker,
            $assignment,
            $checklistSnapshot,
            $proofPaths,
        ): array {
            $completed = $this->transitionBookingStatus->execute(
                booking: $booking,
                toStatus: BookingStatus::Completed,
                actorType: 'worker',
                actorId: $worker->user_id,
                reasonCode: 'service_completed',
            );

            $execution = $this->guard->ensureExecution($completed, $worker);
            $execution->update([
                'finish_at' => now(),
                'checklist_snapshot' => $checklistSnapshot,
                'proof_paths' => $proofPaths,
            ]);

            $assignment->update([
                'status' => BookingAssignmentStatus::Completed,
            ]);

            $worker->update([
                'availability_status' => WorkerAvailabilityStatus::Online,
            ]);

            app(CalculateBookingEarningAction::class)
                ->execute($completed, $worker);

            return [
                'booking' => $completed->fresh(['activeAssignment.worker', 'execution']),
                'execution' => $execution->fresh(),
            ];
        });

        ServiceCompleted::dispatch($result['booking'], $result['execution']);

        return $result['booking'];
    }
}
