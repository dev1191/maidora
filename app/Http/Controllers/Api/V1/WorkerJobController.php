<?php

namespace App\Http\Controllers\Api\V1;

use App\Domain\Booking\Models\Booking;
use App\Domain\Compensation\Services\CompensationPlanResolver;
use App\Domain\ServiceExecution\Actions\CompleteServiceAction;
use App\Domain\ServiceExecution\Actions\MarkWorkerArrivedAction;
use App\Domain\ServiceExecution\Actions\MarkWorkerArrivingAction;
use App\Domain\ServiceExecution\Actions\StartServiceAction;
use App\Domain\Worker\Models\WorkerProfile;
use App\Enums\BookingAssignmentStatus;
use App\Enums\CompensationModel;
use App\Http\Requests\Api\V1\CompleteServiceRequest;
use App\Http\Requests\Api\V1\StartServiceRequest;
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
        $validated = $request->validate([
            'status' => ['sometimes', 'in:upcoming,past,active,today,pending,searching,assigned,accepted,arriving,arrived,in_progress,completed,cancelled,failed,disputed'],
            'from' => ['sometimes', 'date_format:Y-m-d'],
            'to' => ['sometimes', 'date_format:Y-m-d'],
            'per_page' => ['sometimes', 'integer', 'min:1', 'max:50'],
            'page' => ['sometimes', 'integer', 'min:1'],
        ]);

        $bookings = Booking::query()
            ->with(['items.service', 'address', 'zone', 'execution', 'customer', 'activeAssignment.worker.user'])
            ->whereHas('assignments', function ($query) use ($worker): void {
                $query
                    ->where('worker_id', $worker->id)
                    ->whereIn('status', [
                        BookingAssignmentStatus::Assigned->value,
                        BookingAssignmentStatus::Accepted->value,
                        BookingAssignmentStatus::Completed->value,
                    ]);
            })
            ->when(isset($validated['status']), function ($query) use ($validated): void {
                $status = $validated['status'];
                match ($status) {
                    'upcoming' => $query->whereIn('status', ['pending', 'searching', 'assigned', 'accepted', 'arriving', 'arrived', 'in_progress']),
                    'active' => $query->whereIn('status', ['assigned', 'accepted', 'arriving', 'arrived', 'in_progress']),
                    'past', 'completed' => $query->whereIn('status', ['completed', 'cancelled', 'failed', 'disputed']),
                    'today' => $query->whereDate('scheduled_start_at', today()),
                    default => $query->where('status', $status),
                };
            })
            ->when(isset($validated['from']), fn ($query) => $query->whereDate('scheduled_start_at', '>=', $validated['from']))
            ->when(isset($validated['to']), fn ($query) => $query->whereDate('scheduled_start_at', '<=', $validated['to']))
            ->latest('scheduled_start_at')
            ->paginate((int) ($validated['per_page'] ?? 20));

        $items = collect($bookings->items())
            ->map(fn (Booking $booking): array => $this->formatBooking($booking, false))
            ->values()
            ->all();

        return $this->success($items, [
            'current_page' => $bookings->currentPage(),
            'last_page' => $bookings->lastPage(),
            'per_page' => $bookings->perPage(),
            'total' => $bookings->total(),
        ]);
    }

    public function show(Request $request, Booking $booking): JsonResponse
    {
        $worker = $this->requireWorkerProfile($request);

        $hasAssignment = $booking->assignments()
            ->where('worker_id', $worker->id)
            ->whereIn('status', [
                BookingAssignmentStatus::Assigned->value,
                BookingAssignmentStatus::Accepted->value,
                BookingAssignmentStatus::Completed->value,
            ])
            ->exists();

        if (! $hasAssignment) {
            abort(403, 'You are not assigned to this booking.');
        }

        $booking->load(['items.service', 'address', 'zone', 'execution', 'customer:id,name,phone', 'activeAssignment.worker.user']);

        return $this->success($this->formatBooking($booking, true));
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

    public function start(StartServiceRequest $request, Booking $booking, StartServiceAction $action): JsonResponse
    {
        $worker = $this->requireWorkerProfile($request);
        $validated = $request->validated();
        $updated = $action->execute($booking, $worker, (string) $validated['code']);

        return $this->success($this->formatBooking($updated));
    }

    public function complete(
        CompleteServiceRequest $request,
        Booking $booking,
        CompleteServiceAction $action,
    ): JsonResponse {
        $worker = $this->requireWorkerProfile($request);
        $validated = $request->validated();

        /** @var array<int, mixed>|null $checklist */
        $checklist = $validated['checklist_snapshot'] ?? null;
        /** @var array<int, string>|null $proofPaths */
        $proofPaths = $validated['proof_paths'] ?? null;

        $updated = $action->execute(
            booking: $booking,
            worker: $worker,
            checklistSnapshot: $checklist,
            proofPaths: $proofPaths,
            completionCode: (string) $validated['completion_code'],
        );

        return $this->success($this->formatBooking($updated));
    }

    /**
     * @return array<string, mixed>
     */
    private function formatBooking(Booking $booking, bool $includeSensitiveAddress = false): array
    {
        $execution = $booking->execution;
        $address = $booking->address;
        $snapshot = $booking->address_snapshot ?? [];
        $customer = $booking->customer;
        $activeAssignment = $booking->activeAssignment;
        $workerProfile = $activeAssignment?->worker;

        $estimatedPayout = null;
        if ($workerProfile !== null) {
            $plan = app(CompensationPlanResolver::class)->resolveForWorker(
                $workerProfile,
                $execution?->finish_at ?? $booking->scheduled_end_at ?? $booking->scheduled_start_at ?? now(),
            );

            if ($plan !== null && in_array($plan->pay_model, [CompensationModel::PerBooking, CompensationModel::Hybrid], true)) {
                $bookingTotalMinor = (int) round(((float) $booking->total_amount) * 100, 0, PHP_ROUND_HALF_UP);
                $percentAmount = (int) round(
                    ($bookingTotalMinor * $plan->per_booking_percent_bps) / 10000,
                    0,
                    PHP_ROUND_HALF_UP,
                );
                $estimatedPayout = round(($plan->per_booking_flat_minor + $percentAmount) / 100, 2);
            }
        }

        return [
            'id' => $booking->id,
            'booking_number' => $booking->booking_number,
            'status' => $booking->status->value,
            'status_v2' => $booking->status->value,
            'booking_type' => $booking->booking_type->value,
            'timing' => [
                'scheduled_start_at' => $booking->scheduled_start_at?->toIso8601String(),
                'scheduled_end_at' => $booking->scheduled_end_at?->toIso8601String(),
                'arrival_at' => $execution?->arrival_at?->toIso8601String(),
                'start_at' => $execution?->start_at?->toIso8601String(),
                'finish_at' => $execution?->finish_at?->toIso8601String(),
                'duration_minutes' => $booking->duration_minutes,
            ],
            'actions' => [
                'can_arrive' => in_array($booking->status->value, ['accepted', 'arriving'], true),
                'can_start' => $booking->status->value === 'arrived',
                'can_complete' => $booking->status->value === 'in_progress',
                'can_release' => in_array($booking->status->value, ['assigned', 'accepted', 'arriving', 'arrived'], true),
                'can_no_show' => in_array($booking->status->value, ['assigned', 'accepted', 'arriving', 'arrived'], true),
                'can_call' => false,
                'can_chat' => $booking->isChatWritable(),
            ],
            'scheduled_start_at' => $booking->scheduled_start_at?->toIso8601String(),
            'scheduled_end_at' => $booking->scheduled_end_at?->toIso8601String(),
            'duration_minutes' => $booking->duration_minutes,
            'total_amount' => (float) $booking->total_amount,
            'estimated_payout' => $estimatedPayout,
            'currency' => $booking->currency,
            'execution' => $execution !== null ? [
                'arrival_at' => $execution->arrival_at?->toIso8601String(),
                'start_at' => $execution->start_at?->toIso8601String(),
                'finish_at' => $execution->finish_at?->toIso8601String(),
            ] : null,
            'customer' => $customer !== null ? [
                'id' => $customer->id,
                'display_name' => $customer->name,
                'phone_masked' => $this->maskPhone($customer->phone),
            ] : null,
            'address' => $address !== null || $snapshot !== [] ? [
                'line1' => $address->address_text ?? $snapshot['address_text'] ?? $snapshot['line1'] ?? null,
                'line2' => $address->label ?? $snapshot['line2'] ?? null,
                'landmark' => $snapshot['landmark'] ?? null,
                'city' => $address->zone->name ?? $snapshot['city'] ?? null,
                'pincode' => $snapshot['pincode'] ?? null,
                'lat' => $address !== null ? (float) $address->latitude : ($snapshot['latitude'] ?? null),
                'lng' => $address !== null ? (float) $address->longitude : ($snapshot['longitude'] ?? null),
                'access_notes' => $includeSensitiveAddress
                    ? ($address->instructions ?? $snapshot['access_notes'] ?? null)
                    : null,
            ] : null,
            'items' => $booking->items->map(fn ($item): array => [
                'name' => $item->name_snapshot,
                'duration_minutes' => $item->duration_minutes,
            ])->values()->all(),
            'instructions' => $address->instructions ?? $snapshot['instructions'] ?? null,
            'contact_policy' => [
                'call_allowed' => false,
                'chat_only' => true,
            ],
        ];
    }

    private function maskPhone(?string $phone): ?string
    {
        if ($phone === null || $phone === '') {
            return null;
        }

        $digits = preg_replace('/\D/', '', $phone) ?: '';
        if (strlen($digits) < 4) {
            return str_repeat('•', strlen($digits));
        }

        $prefix = str_starts_with($phone, '+') ? substr($phone, 0, 3) : substr($phone, 0, 2);

        return $prefix.' '.str_repeat('•', max(4, strlen($digits) - 6)).' '.substr($digits, -4);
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
