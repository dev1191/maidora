<?php

namespace App\Http\Controllers\Admin;

use App\Domain\Booking\Models\Booking;
use App\Domain\Dispatch\Actions\AssignWorkerAction;
use App\Domain\Dispatch\Actions\FindEligibleWorkersAction;
use App\Domain\Dispatch\Actions\RankCandidatesAction;
use App\Domain\Dispatch\Actions\ReassignWorkerAction;
use App\Domain\Dispatch\Actions\StartDispatchAction;
use App\Domain\Worker\Models\WorkerProfile;
use App\Domain\Zone\Models\ServiceZone;
use App\Enums\BookingStatus;
use App\Enums\UserStatus;
use App\Enums\WorkerApprovalStatus;
use App\Enums\WorkerAvailabilityStatus;
use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class AdminDispatchController extends Controller
{
    public function index(Request $request): Response
    {
        Gate::authorize('dispatch.manage');

        $zoneId = $request->integer('zone_id');
        $status = trim((string) $request->string('status'));

        $activeStatuses = [
            BookingStatus::Pending->value,
            BookingStatus::Searching->value,
            BookingStatus::Assigned->value,
            BookingStatus::Accepted->value,
            BookingStatus::Arriving->value,
            BookingStatus::Arrived->value,
            BookingStatus::InProgress->value,
            BookingStatus::Failed->value,
        ];

        $activeBookings = Booking::query()
            ->with([
                'customer:id,name,phone',
                'zone:id,name,code',
                'activeAssignment.worker:id,display_name,worker_code,rating_average,availability_status',
                'execution',
                'items',
            ])
            ->whereIn('status', $activeStatuses)
            ->when($zoneId > 0, fn ($query) => $query->where('zone_id', $zoneId))
            ->when($status !== '', fn ($query) => $query->where('status', $status))
            ->orderByRaw("CASE status WHEN 'failed' THEN 0 WHEN 'searching' THEN 1 WHEN 'pending' THEN 2 ELSE 3 END")
            ->orderBy('scheduled_start_at')
            ->paginate(15)
            ->withQueryString()
            ->through(function (Booking $booking): array {
                $activeAssignment = $booking->activeAssignment;
                $assignedWorker = $activeAssignment?->worker;

                return [
                    'id' => $booking->id,
                    'booking_number' => $booking->booking_number,
                    'booking_type' => $booking->booking_type->value,
                    'status' => $booking->status->value,
                    'zone_id' => $booking->zone_id,
                    'zone_name' => $booking->zone?->name,
                    'customer_name' => $booking->customer->name ?? $booking->customer->phone ?? 'Customer',
                    'customer_phone' => $booking->customer?->phone,
                    'scheduled_start_at' => $booking->scheduled_start_at?->toIso8601String(),
                    'duration_minutes' => $booking->duration_minutes,
                    'total_amount' => (float) $booking->total_amount,
                    'currency' => $booking->currency,
                    'items_summary' => $booking->items->pluck('name_snapshot')->implode(', '),
                    'assigned_worker' => $assignedWorker !== null ? [
                        'id' => $assignedWorker->id,
                        'worker_code' => $assignedWorker->worker_code,
                        'display_name' => $assignedWorker->display_name,
                        'rating_average' => (float) $assignedWorker->rating_average,
                    ] : null,
                    'assignment_status' => $activeAssignment?->status->value,
                    'offer_round' => $activeAssignment?->offer_round,
                    'offer_expires_at' => $activeAssignment?->expires_at->toIso8601String(),
                ];
            });

        $onlineWorkers = WorkerProfile::query()
            ->with(['homeZone:id,name', 'user:id,status,phone', 'user.media'])
            ->where('approval_status', WorkerApprovalStatus::Approved)
            ->whereHas('user', fn ($query) => $query->where('status', UserStatus::Active))
            ->when($zoneId > 0, fn ($query) => $query->where('home_zone_id', $zoneId))
            ->orderByRaw("CASE availability_status WHEN 'online' THEN 0 WHEN 'busy' THEN 1 ELSE 2 END")
            ->orderByDesc('rating_average')
            ->limit(100)
            ->get()
            ->map(fn (WorkerProfile $worker): array => [
                'id' => $worker->id,
                'worker_code' => $worker->worker_code,
                'display_name' => $worker->display_name,
                'phone' => $worker->user?->phone,
                'avatar_url' => $worker->user->avatar,
                'availability_status' => $worker->availability_status->value,
                'rating_average' => (float) $worker->rating_average,
                'home_zone_name' => $worker->homeZone?->name,
                'current_latitude' => $worker->current_latitude !== null ? (float) $worker->current_latitude : null,
                'current_longitude' => $worker->current_longitude !== null ? (float) $worker->current_longitude : null,
                'location_updated_at' => $worker->location_updated_at?->toIso8601String(),
            ])
            ->values()
            ->all();

        $inFlightStatuses = [
            BookingStatus::Assigned->value,
            BookingStatus::Accepted->value,
            BookingStatus::Arriving->value,
            BookingStatus::Arrived->value,
            BookingStatus::InProgress->value,
        ];

        // One aggregate pass for the booking figures: this endpoint is hit by
        // every coalesced realtime reload, so keep it to a single scan.
        $bookingStats = Booking::query()
            ->selectRaw(
                'SUM(CASE WHEN status = ? THEN 1 ELSE 0 END) as searching, '
                .'SUM(CASE WHEN status = ? THEN 1 ELSE 0 END) as failed, '
                .'SUM(CASE WHEN status IN ('.implode(',', array_fill(0, count($inFlightStatuses), '?')).') THEN 1 ELSE 0 END) as in_flight',
                [BookingStatus::Searching->value, BookingStatus::Failed->value, ...$inFlightStatuses],
            )
            ->toBase()
            ->first();

        return Inertia::render('admin/dispatch/index', [
            'activeBookings' => $activeBookings,
            'onlineWorkers' => $onlineWorkers,
            'zones' => ServiceZone::query()->orderBy('name')->get(['id', 'name']),
            'filters' => [
                'zone_id' => $zoneId > 0 ? (string) $zoneId : '',
                'status' => $status,
            ],
            'stats' => [
                'searching' => (int) ($bookingStats->searching ?? 0),
                'failed' => (int) ($bookingStats->failed ?? 0),
                'in_flight' => (int) ($bookingStats->in_flight ?? 0),
                'online_workers' => WorkerProfile::query()
                    ->where('approval_status', WorkerApprovalStatus::Approved)
                    ->where('availability_status', WorkerAvailabilityStatus::Online)
                    ->count(),
            ],
        ]);
    }

    public function candidates(
        Request $request,
        FindEligibleWorkersAction $findEligible,
        RankCandidatesAction $rankCandidates,
    ): JsonResponse {
        Gate::authorize('dispatch.manage');

        $validated = $request->validate([
            'booking_id' => ['required', 'integer', 'exists:bookings,id'],
            'radius_km' => ['nullable', 'numeric', 'min:1', 'max:50'],
        ]);

        /** @var Booking $booking */
        $booking = Booking::query()->findOrFail((int) $validated['booking_id']);
        $radiusKm = isset($validated['radius_km']) ? (float) $validated['radius_km'] : 10.0;

        $eligible = $findEligible->execute($booking, $radiusKm, false);
        $ranked = $rankCandidates->execute($eligible, $radiusKm);

        return response()->json([
            'candidates' => $ranked->map(function (array $entry): array {
                /** @var WorkerProfile $worker */
                $worker = $entry['worker'];

                return [
                    'id' => $worker->id,
                    'worker_code' => $worker->worker_code,
                    'display_name' => $worker->display_name,
                    'availability_status' => $worker->availability_status->value,
                    'rating_average' => (float) $worker->rating_average,
                    'distance_meters' => $entry['distance_meters'],
                    'score' => $entry['score'],
                ];
            })->values()->all(),
        ]);
    }

    public function start(
        Request $request,
        Booking $booking,
        StartDispatchAction $startDispatch,
    ): RedirectResponse {
        Gate::authorize('dispatch.manage');

        /** @var User $admin */
        $admin = $request->user();
        $startDispatch->execute($booking, 'admin', $admin->id);

        return back()->with('success', 'Dispatch started for booking.');
    }

    public function assign(
        Request $request,
        Booking $booking,
        AssignWorkerAction $assignWorker,
    ): RedirectResponse {
        Gate::authorize('dispatch.manage');

        $validated = $request->validate([
            'worker_id' => ['required', 'integer', 'exists:worker_profiles,id'],
            'override_reason' => ['nullable', 'string', 'max:255'],
        ]);

        /** @var WorkerProfile $worker */
        $worker = WorkerProfile::query()->findOrFail((int) $validated['worker_id']);
        /** @var User $admin */
        $admin = $request->user();
        $reason = $validated['override_reason'] ?? null;

        $assignWorker->execute(
            booking: $booking,
            worker: $worker,
            admin: $admin,
            overrideReason: is_string($reason) ? $reason : null,
        );

        return back()->with('success', 'Worker assigned to booking.');
    }

    public function reassign(
        Request $request,
        Booking $booking,
        ReassignWorkerAction $reassignWorker,
    ): RedirectResponse {
        Gate::authorize('dispatch.manage');

        $validated = $request->validate([
            'worker_id' => ['required', 'integer', 'exists:worker_profiles,id'],
            'override_reason' => ['required', 'string', 'max:255'],
        ]);

        /** @var WorkerProfile $worker */
        $worker = WorkerProfile::query()->findOrFail((int) $validated['worker_id']);
        /** @var User $admin */
        $admin = $request->user();

        $reassignWorker->execute(
            booking: $booking,
            newWorker: $worker,
            admin: $admin,
            reason: (string) $validated['override_reason'],
        );

        return back()->with('success', 'Worker reassigned to booking.');
    }
}
