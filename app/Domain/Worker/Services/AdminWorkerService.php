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
     * @return array{
     *     zones: Collection<int, ServiceZone>,
     *     services: Collection<int, Service>,
     *     compensationPlans: Collection<int, WorkerCompensationPlan>,
     *     documentTypes: Collection<int, WorkerDocumentType>,
     * }
     */
    public function formOptions(): array
    {
        return [
            'zones' => ServiceZone::query()->orderBy('name')->get(['id', 'name']),
            'services' => Service::query()->orderBy('name')->get(['id', 'name']),
            'compensationPlans' => WorkerCompensationPlan::query()->orderBy('id')->get(['id', 'name']),
            'documentTypes' => WorkerDocumentType::query()->orderBy('name')->get(['id', 'name']),
        ];
    }
}
