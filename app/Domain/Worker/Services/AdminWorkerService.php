<?php

declare(strict_types=1);

namespace App\Domain\Worker\Services;

use App\Domain\Catalog\Models\Service;
use App\Domain\Compensation\Models\WorkerCompensationPlan;
use App\Domain\Worker\Models\WorkerDocumentType;
use App\Domain\Zone\Models\ServiceZone;
use Illuminate\Database\Eloquent\Collection;

class AdminWorkerService
{
    /**
     * Translatable `name` attributes must be mapped to their current-locale
     * string: serializing the models directly exposes the full
     * translations array ({en: ...}) to the frontend.
     *
     * @return array{
     *     zones: Collection<int, ServiceZone>,
     *     services: array<int, array{id: int, name: string}>,
     *     compensationPlans: array<int, array{id: int, name: string}>,
     *     documentTypes: array<int, array{id: int, name: string}>,
     * }
     */
    public function formOptions(): array
    {
        return [
            'zones' => ServiceZone::query()->orderBy('name')->get(['id', 'name']),
            'services' => Service::query()->orderBy('name')->get(['id', 'name'])
                ->map(fn (Service $service): array => ['id' => $service->id, 'name' => $service->name])
                ->values()
                ->all(),
            'compensationPlans' => WorkerCompensationPlan::query()->orderBy('id')->get(['id', 'name'])
                ->map(fn (WorkerCompensationPlan $plan): array => ['id' => $plan->id, 'name' => $plan->name])
                ->values()
                ->all(),
            'documentTypes' => WorkerDocumentType::query()->orderBy('name')->get(['id', 'name'])
                ->map(fn (WorkerDocumentType $type): array => ['id' => $type->id, 'name' => $type->name])
                ->values()
                ->all(),
        ];
    }
}
