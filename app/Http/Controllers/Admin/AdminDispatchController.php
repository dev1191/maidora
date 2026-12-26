<?php

namespace App\Http\Controllers\Admin;

use App\Domain\Booking\Models\Booking;
use App\Domain\Dispatch\Actions\AssignWorkerAction;
use App\Domain\Dispatch\Actions\FindEligibleWorkersAction;
use App\Domain\Dispatch\Actions\RankCandidatesAction;
use App\Domain\Dispatch\Actions\ReassignWorkerAction;
use App\Domain\Dispatch\Actions\StartDispatchAction;
use App\Domain\Dispatch\Services\AdminDispatchService;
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
    public function __construct(
        private readonly AdminDispatchService $dispatchService,
    ) {}

    public function index(Request $request): Response
    {
        Gate::authorize('dispatch.manage');

        return Inertia::render(
            'admin/dispatch/index',
            $this->dispatchService->indexData(
                $request->integer('zone_id'),
                trim((string) $request->string('status')),
            ),
        );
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
