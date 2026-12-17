<?php

namespace App\Domain\Compensation\Actions;

use App\Domain\Compensation\Models\WorkerTimeOffRequest;
use App\Domain\Worker\Models\WorkerProfile;
use App\Enums\WorkerTimeOffRequestStatus;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class RequestWorkerTimeOffAction
{
    public function execute(
        WorkerProfile $worker,
        string $startDate,
        string $endDate,
        string $reason,
    ): WorkerTimeOffRequest {
        $start = Carbon::parse($startDate);
        $end = Carbon::parse($endDate);

        if ($start->gt($end)) {
            throw ValidationException::withMessages([
                'start_date' => ['Start date must be before or equal to end date.'],
            ]);
        }

        // Check for overlapping existing pending/approved requests
        $overlapping = WorkerTimeOffRequest::query()
            ->where('worker_profile_id', $worker->id)
            ->whereIn('status', [WorkerTimeOffRequestStatus::Pending, WorkerTimeOffRequestStatus::Approved])
            ->where(function ($q) use ($start, $end): void {
                $q->whereBetween('start_date', [$start, $end])
                    ->orWhereBetween('end_date', [$start, $end])
                    ->orWhere(function ($q2) use ($start, $end): void {
                        $q2->where('start_date', '<=', $start)
                            ->where('end_date', '>=', $end);
                    });
            })
            ->exists();

        if ($overlapping) {
            throw ValidationException::withMessages([
                'start_date' => ['You already have a pending or approved time-off request overlapping these dates.'],
            ]);
        }

        return DB::transaction(function () use ($worker, $start, $end, $reason): WorkerTimeOffRequest {
            return WorkerTimeOffRequest::query()->create([
                'worker_profile_id' => $worker->id,
                'start_date' => $start,
                'end_date' => $end,
                'duration_days' => (int) $start->diffInDays($end) + 1,
                'reason' => $reason,
                'status' => WorkerTimeOffRequestStatus::Pending,
            ]);
        });
    }
}
