<?php

namespace App\Http\Controllers\Api\V1;

use App\Domain\Catalog\Models\Service;
use App\Domain\Worker\Actions\SyncWorkerServicesAction;
use App\Domain\Worker\Models\WorkerService;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Collection;
use Illuminate\Validation\ValidationException;

class WorkerServiceController extends ApiController
{
    public function index(Request $request): JsonResponse
    {
        /** @var User $user */
        $user = $request->user();
        $worker = $user->workerProfile;

        $validated = $request->validate([
            'scope' => ['sometimes', 'string', 'in:mine,all'],
        ]);

        $scope = $validated['scope'] ?? 'mine';

        /** @var Collection<int, WorkerService> $linksByServiceId */
        $linksByServiceId = $worker !== null
            ? $worker->workerServices()->get()->keyBy('service_id')
            : collect();

        $query = Service::query()
            ->where('active', true)
            ->orderBy('sort_order');

        if ($scope === 'all') {
            if ($worker !== null && $worker->home_zone_id !== null) {
                $zoneId = (int) $worker->home_zone_id;
                $query->whereHas('zoneRules', fn ($zoneQuery) => $zoneQuery
                    ->where('zone_id', $zoneId)
                    ->where('active', true));
            }
        } elseif ($linksByServiceId->isNotEmpty()) {
            $query->whereIn('id', $linksByServiceId->keys()->all());
        } else {
            return $this->success([]);
        }

        $data = $query->get()
            ->map(fn (Service $service): array => $this->formatServiceRow(
                $service,
                $linksByServiceId->get($service->id),
                $worker?->experience,
            ))
            ->values()
            ->all();

        return $this->success($data);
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

        $synced = $action->execute($worker, $serviceIds);

        // Save experience level
        if (isset($validated['experience'])) {
            $worker->update(['experience' => $validated['experience']]);
        }

        $experience = $worker->fresh()?->experience;

        $data = $synced->map(fn (WorkerService $ws): array => $this->formatServiceRow(
            $ws->service,
            $ws,
            $experience,
        ))->values()->all();

        return $this->success($data);
    }

    /**
     * Build one WorkerService response row (see partner-api.json WorkerService schema).
     *
     * - service_id:          the catalog service id
     * - service_name/slug:   display name and slug (app maps slug to tile icon)
     * - selected:            true when the worker has a WorkerService link for this service
     * - id:                  the WorkerService LINK id — null when not selected
     *                        (not to be confused with service_id)
     * - eligibility_status:  pending/approved/rejected/suspended from the link — null when not selected
     * - approved_at:         when the link was approved — null when not selected or not yet approved
     * - is_default:          true only for the "house help" service (hourly-home-help)
     * - experience:          the worker's experience level, repeated on every row — null until set via PATCH
     *
     * @return array<string, mixed>
     */
    private function formatServiceRow(?Service $service, ?WorkerService $link, ?string $experience): array
    {
        return [
            'service_id' => $service !== null ? $service->id : $link?->service_id,
            'service_name' => $service?->name,
            'service_slug' => $service?->slug,
            'selected' => $link !== null,
            'id' => $link?->id,
            'eligibility_status' => $link?->eligibility_status?->value,
            'approved_at' => format_datetime($link?->approved_at),
            'is_default' => $service !== null && $service->slug === 'hourly-home-help',
            'experience' => $experience,
        ];
    }
}
