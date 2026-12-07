<?php

namespace App\Http\Controllers\Api\V1;

use App\Domain\Worker\Models\WorkerProfile;
use Illuminate\Http\JsonResponse;

class WorkerVerificationController extends ApiController
{
    public function show(WorkerProfile $worker): JsonResponse
    {
        $worker->loadMissing('user:id,name');

        return $this->success([
            'worker_id' => $worker->id,
            'name' => $worker->user?->name ?? $worker->display_name,
            'rating_average' => (float) ($worker->rating_average ?? 0),
            'rating_count' => (int) ($worker->rating_count ?? 0),
            'identity_verified' => ($worker->approval_status?->value ?? $worker->approval_status) === 'approved',
            'background_check_verified' => $worker->approved_at !== null,
            'verified_at' => $worker->approved_at?->toIso8601String(),
        ]);
    }
}
