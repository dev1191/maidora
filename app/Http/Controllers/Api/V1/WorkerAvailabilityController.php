<?php

namespace App\Http\Controllers\Api\V1;

use App\Domain\Worker\Actions\UpdateWorkerAvailabilityAction;
use App\Domain\Worker\Actions\UpdateWorkerLocationAction;
use App\Domain\Worker\Models\WorkerProfile;
use App\Enums\WorkerAvailabilityStatus;
use App\Http\Requests\Api\V1\UpdateWorkerLocationRequest;
use App\Models\User;
use Dedoc\Scramble\Attributes\Group;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;

#[Group('Worker - Availability')]
class WorkerAvailabilityController extends ApiController
{
    public function goOnline(Request $request, UpdateWorkerAvailabilityAction $action): JsonResponse
    {
        $worker = $this->requireWorkerProfile($request);
        $updated = $action->execute($worker, WorkerAvailabilityStatus::Online);

        return $this->success([
            'availability_status' => $updated->availability_status->value,
            'last_online_at' => $updated->last_online_at?->toIso8601String(),
        ]);
    }

    public function goOffline(Request $request, UpdateWorkerAvailabilityAction $action): JsonResponse
    {
        $worker = $this->requireWorkerProfile($request);
        $updated = $action->execute($worker, WorkerAvailabilityStatus::Offline);

        return $this->success([
            'availability_status' => $updated->availability_status->value,
        ]);
    }

    public function pause(Request $request, UpdateWorkerAvailabilityAction $action): JsonResponse
    {
        $worker = $this->requireWorkerProfile($request);
        $updated = $action->execute($worker, WorkerAvailabilityStatus::Paused);

        return $this->success([
            'availability_status' => $updated->availability_status->value,
        ]);
    }

    public function updateLocation(UpdateWorkerLocationRequest $request, UpdateWorkerLocationAction $action): JsonResponse
    {
        $worker = $this->requireWorkerProfile($request);
        $validated = $request->validated();

        $updated = $action->execute(
            worker: $worker,
            latitude: (float) $validated['latitude'],
            longitude: (float) $validated['longitude'],
            accuracyMeters: isset($validated['accuracy_m']) ? (int) $validated['accuracy_m'] : null,
        );

        return $this->success([
            'current_latitude' => $updated->current_latitude !== null ? (float) $updated->current_latitude : null,
            'current_longitude' => $updated->current_longitude !== null ? (float) $updated->current_longitude : null,
            'location_accuracy_m' => $updated->location_accuracy_m,
            'location_updated_at' => $updated->location_updated_at?->toIso8601String(),
        ]);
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
