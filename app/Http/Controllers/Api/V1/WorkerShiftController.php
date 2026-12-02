<?php

namespace App\Http\Controllers\Api\V1;

use App\Domain\Compensation\Actions\RecordShiftCheckInAction;
use App\Domain\Compensation\Actions\RecordShiftCheckOutAction;
use App\Domain\Compensation\Models\WorkerShift;
use App\Domain\Worker\Models\WorkerProfile;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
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
