<?php

namespace App\Domain\Worker\Actions;

use App\Domain\Dispatch\Services\WorkerLocationStore;
use App\Domain\Worker\Models\WorkerProfile;
use App\Enums\WorkerApprovalStatus;
use App\Enums\WorkerAvailabilityStatus;
use Illuminate\Validation\ValidationException;

class UpdateWorkerAvailabilityAction
{
    public function __construct(
        private readonly WorkerLocationStore $locationStore,
    ) {}

    public function execute(WorkerProfile $worker, WorkerAvailabilityStatus $status): WorkerProfile
    {
        if (
            in_array($status, [WorkerAvailabilityStatus::Online, WorkerAvailabilityStatus::Busy], true)
            && $worker->approval_status !== WorkerApprovalStatus::Approved
        ) {
            throw ValidationException::withMessages([
                'status' => ['Only approved workers can go online.'],
            ]);
        }

        $attributes = [
            'availability_status' => $status,
        ];

        if ($status === WorkerAvailabilityStatus::Online) {
            $attributes['last_online_at'] = now();
        }

        if ($status === WorkerAvailabilityStatus::Offline) {
            $this->locationStore->removeWorker($worker);
        }

        $worker->update($attributes);

        return $worker->fresh();
    }
}
