<?php

namespace App\Domain\Worker\Actions;

use App\Domain\Worker\Models\WorkerService;
use App\Enums\WorkerServiceEligibilityStatus;
use App\Models\User;

class ReviewWorkerServiceAction
{
    public function execute(
        WorkerService $workerService,
        User $actor,
        WorkerServiceEligibilityStatus $status,
    ): WorkerService {
        $previous = $workerService->eligibility_status->value;

        $workerService->update([
            'eligibility_status' => $status,
            'approved_at' => $status === WorkerServiceEligibilityStatus::Approved ? now() : null,
        ]);

        activity('worker_verification')
            ->causedBy($actor)
            ->performedOn($workerService)
            ->withProperties([
                'worker_id' => $workerService->worker_id,
                'service_id' => $workerService->service_id,
                'before_status' => $previous,
                'after_status' => $status->value,
            ])
            ->log("Updated worker service eligibility to {$status->value}");

        return $workerService->refresh();
    }
}
