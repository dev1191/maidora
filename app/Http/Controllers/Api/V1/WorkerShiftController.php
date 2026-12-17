<?php

namespace App\Http\Controllers\Api\V1;

use App\Domain\Compensation\Actions\RecordShiftCheckInAction;
use App\Domain\Compensation\Actions\RecordShiftCheckOutAction;
use App\Domain\Compensation\Actions\RequestWorkerTimeOffAction;
use App\Domain\Compensation\Models\WorkerShift;
use App\Domain\Compensation\Models\WorkerTimeOffRequest;
use App\Domain\Worker\Models\WorkerProfile;
use App\Enums\WorkerTimeOffRequestStatus;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;

class WorkerShiftController extends ApiController
{
    public function index(Request $request): JsonResponse
    {
        $worker = $this->requireWorkerProfile($request);

        $shifts = WorkerShift::query()
            ->with(['zone', 'compensationPlan'])
            ->where('worker_profile_id', $worker->id)
            ->latest('shift_date')
            ->limit(50)
            ->get()
            ->map(fn (WorkerShift $shift): array => $this->formatShift($shift));

        return $this->success($shifts);
    }

    public function checkIn(
        Request $request,
        WorkerShift $shift,
        RecordShiftCheckInAction $action,
    ): JsonResponse {
        $worker = $this->requireWorkerProfile($request);
        $this->ensureShiftOwner($shift, $worker);

        $validated = $request->validate([
            'latitude' => ['nullable', 'numeric', 'between:-90,90'],
            'longitude' => ['nullable', 'numeric', 'between:-180,180'],
        ]);

        $updated = $action->execute(
            shift: $shift,
            latitude: isset($validated['latitude']) ? (float) $validated['latitude'] : null,
            longitude: isset($validated['longitude']) ? (float) $validated['longitude'] : null,
        );

        return $this->success($this->formatShift($updated->loadMissing(['zone', 'compensationPlan'])));
    }

    public function checkOut(
        Request $request,
        WorkerShift $shift,
        RecordShiftCheckOutAction $action,
    ): JsonResponse {
        $worker = $this->requireWorkerProfile($request);
        $this->ensureShiftOwner($shift, $worker);

        $validated = $request->validate([
            'latitude' => ['nullable', 'numeric', 'between:-90,90'],
            'longitude' => ['nullable', 'numeric', 'between:-180,180'],
        ]);

        $updated = $action->execute(
            shift: $shift,
            latitude: isset($validated['latitude']) ? (float) $validated['latitude'] : null,
            longitude: isset($validated['longitude']) ? (float) $validated['longitude'] : null,
        );

        return $this->success($this->formatShift($updated->loadMissing(['zone', 'compensationPlan'])));
    }

    /**
     * Get worker's time off requests.
     *
     * Query params:
     *   status   - optional: pending, approved, rejected, cancelled
     *   per_page - optional: 1-50 (default 15)
     */
    public function timeOffRequests(Request $request): JsonResponse
    {
        $worker = $this->requireWorkerProfile($request);

        $validated = $request->validate([
            'status' => ['sometimes', Rule::enum(WorkerTimeOffRequestStatus::class)],
            'per_page' => ['sometimes', 'integer', 'min:1', 'max:50'],
        ]);

        $query = WorkerTimeOffRequest::query()
            ->where('worker_profile_id', $worker->id)
            ->latest('created_at');

        if (isset($validated['status'])) {
            $query->where('status', $validated['status']);
        }

        $requests = $query->paginate((int) ($validated['per_page'] ?? 15))
            ->through(function ($req): array {
                /** @var WorkerTimeOffRequest $req */
                return [
                    'id' => $req->id,
                    'start_date' => $req->start_date->toDateString(),
                    'end_date' => $req->end_date->toDateString(),
                    'duration_days' => $req->duration_days,
                    'reason' => $req->reason,
                    'status' => $req->status->value,
                    'admin_notes' => $req->admin_notes,
                    'reviewed_by' => $req->reviewer?->name,
                    'reviewed_at' => $req->reviewed_at?->toIso8601String(),
                    'created_at' => $req->created_at->toIso8601String(),
                ];
            });

        return $this->success($requests);
    }

    /**
     * Request time off (leave).
     *
     * Body params:
     *   start_date - required, date (Y-m-d)
     *   end_date   - required, date (Y-m-d)
     *   reason     - required, string, max:500
     */
    public function requestTimeOff(
        Request $request,
        RequestWorkerTimeOffAction $action,
    ): JsonResponse {
        $worker = $this->requireWorkerProfile($request);

        $validated = $request->validate([
            'start_date' => ['required', 'date_format:Y-m-d'],
            'end_date' => ['required', 'date_format:Y-m-d', 'after_or_equal:start_date'],
            'reason' => ['required', 'string', 'max:500'],
        ]);

        $timeOff = $action->execute(
            worker: $worker,
            startDate: $validated['start_date'],
            endDate: $validated['end_date'],
            reason: $validated['reason'],
        );

        return $this->success([
            'id' => $timeOff->id,
            'start_date' => $timeOff->start_date->toDateString(),
            'end_date' => $timeOff->end_date->toDateString(),
            'duration_days' => $timeOff->duration_days,
            'reason' => $timeOff->reason,
            'status' => $timeOff->status->value,
            'created_at' => $timeOff->created_at->toIso8601String(),
        ], status: 201);
    }

    private function ensureShiftOwner(WorkerShift $shift, WorkerProfile $worker): void
    {
        if ($shift->worker_profile_id !== $worker->id) {
            abort(403, 'Shift does not belong to this worker.');
        }
    }

    private function requireWorkerProfile(Request $request): WorkerProfile
    {
        /** @var User $user */
        $user = $request->user();
        $worker = $user->workerProfile;

        if ($worker === null) {
            throw ValidationException::withMessages([
                'worker' => 'Worker profile not found.',
            ]);
        }

        return $worker;
    }

    /**
     * @return array<string, mixed>
     */
    private function formatShift(WorkerShift $shift): array
    {
        return [
            'id' => $shift->id,
            'shift_date' => $shift->shift_date->toDateString(),
            'status' => $shift->status->value,
            'scheduled_start_at' => $shift->scheduled_start_at->toIso8601String(),
            'scheduled_end_at' => $shift->scheduled_end_at->toIso8601String(),
            'check_in_at' => $shift->check_in_at?->toIso8601String(),
            'check_out_at' => $shift->check_out_at?->toIso8601String(),
            'eligible_minutes' => $shift->eligible_minutes,
            'zone' => $shift->zone ? [
                'id' => $shift->zone->id,
                'name' => $shift->zone->name,
                'timezone' => $shift->zone->timezone,
            ] : null,
            'compensation_plan' => $shift->compensationPlan ? [
                'id' => $shift->compensationPlan->id,
                'code' => $shift->compensationPlan->code,
                'name' => $shift->compensationPlan->name,
                'pay_model' => $shift->compensationPlan->pay_model->value,
            ] : null,
        ];
    }
}
