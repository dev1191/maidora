<?php

namespace App\Http\Controllers\Api\V1;

use App\Domain\Catalog\Models\Service;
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

        $scope = $request->string('scope', 'mine');

        // Get all active services from catalog
        $services = Service::query()
            ->where('active', true)
            ->orderBy('sort_order')
            ->get();

        // Get worker's selected service IDs
        $selectedServiceIds = $worker
            ? $worker->workerServices()->pluck('service_id')->all()
            : [];

        $data = $services->map(fn (Service $service): array => [
            'id' => $service->id,
            'service_id' => $service->id,
            'service_name' => $service->name,
            'service_slug' => $service->slug,
            'selected' => in_array($service->id, $selectedServiceIds),
            'image_url' => $service->getFirstMediaUrl('image') ?? null,
        ])->values()->all();

        return $this->success([
            'services' => $data,
            'experience' => $worker?->experience,
        ]);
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
            'experience' => ['sometimes', 'nullable', 'string', 'in:lt_1y,1_3y,3y_plus'],
        ]);

        /** @var array<int, int> $serviceIds */
        $serviceIds = $validated['service_ids'];

        $synced = $action->execute($worker, $serviceIds)->map(fn (WorkerService $ws): array => [
            'id' => $ws->id,
            'service_id' => $ws->service_id,
            'service_name' => $ws->service?->name,
            'eligibility_status' => $ws->eligibility_status->value,
        ]);

        // Save experience level
        if (isset($validated['experience'])) {
            $worker->update(['experience' => $validated['experience']]);
        }

        return $this->success([
            'services' => $synced,
            'experience' => $worker->fresh()->experience,
        ]);
    }
}
