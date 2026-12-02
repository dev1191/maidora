<?php

namespace App\Domain\Worker\Actions;

use App\Domain\Catalog\Models\Service;
use App\Domain\Worker\Models\WorkerProfile;
use App\Domain\Worker\Models\WorkerService;
use App\Enums\WorkerServiceEligibilityStatus;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class SyncWorkerServicesAction
{
    /**
     * @param  array<int, int>  $serviceIds
     * @return Collection<int, WorkerService>
     */
    public function execute(WorkerProfile $worker, array $serviceIds): Collection
    {
        $uniqueIds = array_values(array_unique(array_map('intval', $serviceIds)));

        $activeCount = Service::query()
            ->where('active', true)
            ->whereIn('id', $uniqueIds)
            ->count();

        if ($activeCount !== count($uniqueIds)) {
            throw ValidationException::withMessages([
                'service_ids' => ['One or more selected services are invalid or inactive.'],
            ]);
        }

        return DB::transaction(function () use ($worker, $uniqueIds): Collection {
            WorkerService::query()
                ->where('worker_id', $worker->id)
                ->where('eligibility_status', WorkerServiceEligibilityStatus::Pending)
                ->whereNotIn('service_id', $uniqueIds)
                ->delete();

            foreach ($uniqueIds as $serviceId) {
                WorkerService::query()->firstOrCreate(
                    [
                        'worker_id' => $worker->id,
                        'service_id' => $serviceId,
                    ],
                    [
                        'eligibility_status' => WorkerServiceEligibilityStatus::Pending,
                    ],
                );
            }

            return $worker->workerServices()->with('service:id,name,slug')->get();
        });
    }
}
