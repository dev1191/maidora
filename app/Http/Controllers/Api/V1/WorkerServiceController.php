<?php

namespace App\Http\Controllers\Api\V1;

use App\Domain\Worker\Actions\SyncWorkerServicesAction;
use App\Domain\Worker\Models\WorkerService;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;

class WorkerServiceController extends ApiController
{
    public function index(Request $request): JsonResponse
    {
        /** @var User $user */
        $user = $request->user();
        $worker = $user->workerProfile;

        $services = $worker !== null
            ? $worker->workerServices()
                ->with('service:id,name,slug')
                ->get()
                ->map(fn (WorkerService $ws): array => [
                    'id' => $ws->id,
                    'service_id' => $ws->service_id,
                    'service_name' => $ws->service?->name,
                    'service_slug' => $ws->service?->slug,
                    'eligibility_status' => $ws->eligibility_status->value,
                    'approved_at' => $ws->approved_at?->toIso8601String(),
                ])
                ->values()
                ->all()
            : [];

        return $this->success($services);
    }

    public function update(Request $request, SyncWorkerServicesAction $action): JsonResponse
    {
        /** @var User $user */
        $user = $request->user();
        $worker = $user->workerProfile;

        if ($worker === null) {
            throw ValidationException::withMessages([
                'worker' => ['Create your worker onboarding profile before selecting services.'],
            ]);
        }

        $validated = $request->validate([
            'service_ids' => ['required', 'array', 'min:1'],
            'service_ids.*' => ['integer', 'distinct'],
        ]);

        /** @var array<int, int> $serviceIds */
        $serviceIds = $validated['service_ids'];

        $synced = $action->execute($worker, $serviceIds)->map(fn (WorkerService $ws): array => [
            'id' => $ws->id,
            'service_id' => $ws->service_id,
            'service_name' => $ws->service?->name,
            'eligibility_status' => $ws->eligibility_status->value,
        ]);

        return $this->success($synced);
    }
}
