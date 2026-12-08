<?php

namespace App\Http\Controllers\Api\V1;

use App\Domain\Booking\Models\Booking;
use App\Domain\ServiceExecution\Actions\CompleteServiceAction;
use App\Domain\ServiceExecution\Actions\MarkWorkerArrivedAction;
use App\Domain\ServiceExecution\Actions\MarkWorkerArrivingAction;
use App\Domain\ServiceExecution\Actions\StartServiceAction;
use App\Domain\ServiceExecution\Services\ExecutionGuard;
use App\Domain\Worker\Models\WorkerProfile;
use App\Enums\BookingAssignmentStatus;
use App\Http\Requests\Api\V1\CompleteServiceRequest;
use App\Models\User;
use Dedoc\Scramble\Attributes\Group;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;

#[Group('Worker - Jobs')]
class WorkerJobController extends ApiController
{
    public function index(Request $request): JsonResponse
    {
        $worker = $this->requireWorkerProfile($request);

        $bookings = Booking::query()
            ->with(['items.service', 'address', 'zone', 'execution'])
            ->whereHas('assignments', function ($query) use ($worker): void {
                $query
                    ->where('worker_id', $worker->id)
                    ->whereIn('status', [
                        BookingAssignmentStatus::Assigned->value,
                        BookingAssignmentStatus::Accepted->value,
                        BookingAssignmentStatus::Completed->value,
                    ]);
            })
            ->latest('scheduled_start_at')
            ->get()
            ->map(fn (Booking $booking): array => $this->formatBooking($booking));

        return $this->success($bookings);
    }

    public function show(Request $request, Booking $booking, ExecutionGuard $guard): JsonResponse
    {
        $worker = $this->requireWorkerProfile($request);
        $guard->requireActiveAssignment($booking, $worker);

        $booking->load(['items.service', 'address', 'zone', 'execution', 'customer:id,name,phone']);

        return $this->success($this->formatBooking($booking));
    }

    public function arriving(Request $request, Booking $booking, MarkWorkerArrivingAction $action): JsonResponse
    {
        $worker = $this->requireWorkerProfile($request);
        $updated = $action->execute($booking, $worker);

        return $this->success($this->formatBooking($updated));
    }

    public function arrived(Request $request, Booking $booking, MarkWorkerArrivedAction $action): JsonResponse
    {
        $worker = $this->requireWorkerProfile($request);
        $method = $request->input('verification_method', 'gps');
        $updated = $action->execute($booking, $worker, is_string($method) ? $method : 'gps');

        return $this->success($this->formatBooking($updated));
    }

    public function start(Request $request, Booking $booking, StartServiceAction $action): JsonResponse
    {
        $worker = $this->requireWorkerProfile($request);
        $pinVerified = (bool) $request->boolean('pin_verified', false);
        $updated = $action->execute($booking, $worker, $pinVerified);

        return $this->success($this->formatBooking($updated));
    }

    public function complete(
        CompleteServiceRequest $request,
        Booking $booking,
        CompleteServiceAction $action,
    ): JsonResponse {
        $worker = $this->requireWorkerProfile($request);
        $validated = $request->validated();

        if ($booking->checkout_otp !== null && (string) $request->input('checkout_otp', '') !== $booking->checkout_otp) {
            return $this->error('Invalid check-out OTP.', status: 422);
        }

        /** @var array<int, mixed>|null $checklist */
        $checklist = $validated['checklist_snapshot'] ?? null;
        /** @var array<int, string>|null $proofPaths */
        $proofPaths = $validated['proof_paths'] ?? null;

        $updated = $action->execute($booking, $worker, $checklist, $proofPaths);

        return $this->success($this->formatBooking($updated));
    }

    /**
     * @return array<string, mixed>
     */
    private function formatBooking(Booking $booking): array
    {
        $execution = $booking->execution;

        return [
            'id' => $booking->id,
            'booking_number' => $booking->booking_number,
            'status' => $booking->status->value,
            'booking_type' => $booking->booking_type->value,
            'scheduled_start_at' => $booking->scheduled_start_at->toIso8601String(),
            'scheduled_end_at' => $booking->scheduled_end_at->toIso8601String(),
            'duration_minutes' => $booking->duration_minutes,
            'total_amount' => (float) $booking->total_amount,
            'currency' => $booking->currency,
            'execution' => $execution !== null ? [
                'arrival_at' => $execution->arrival_at?->toIso8601String(),
                'start_at' => $execution->start_at?->toIso8601String(),
                'finish_at' => $execution->finish_at?->toIso8601String(),
            ] : null,
        ];
    }

    private function requireWorkerProfile(Request $request): WorkerProfile
    {
        /** @var User $user */
        $user = $request->user();
        $worker = $user->workerProfile;

        if ($worker === null) {
            throw ValidationException::withMessages([
                'worker' => ['Worker profile not found for the authenticated user.'],
            ]);
        }

        return $worker;
    }
}
