<?php

namespace App\Http\Controllers\Api\V1;

use App\Domain\Dispatch\Models\BookingAssignment;
use App\Domain\Support\Models\CustomerReview;
use App\Domain\Worker\Models\WorkerProfile;
use App\Enums\BookingAssignmentStatus;
use App\Enums\WorkerApprovalStatus;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class WorkerVerificationController extends ApiController
{
    public function profile(WorkerProfile $worker): JsonResponse
    {
        abort_unless($worker->approval_status === WorkerApprovalStatus::Approved, 404);

        $worker->loadMissing([
            'user:id,name',
            'user.media',
            'workerServices.service',
        ]);

        $jobsCompleted = BookingAssignment::query()
            ->where('worker_id', $worker->id)
            ->where('status', BookingAssignmentStatus::Completed)
            ->distinct()
            ->count('booking_id');

        $repeatCustomers = CustomerReview::query()
            ->where('worker_profile_id', $worker->id)
            ->selectRaw('customer_id, COUNT(*) as booking_count')
            ->groupBy('customer_id')
            ->havingRaw('COUNT(*) > 1')
            ->count();

        $repeatCustomerRate = $jobsCompleted > 0
            ? round(($repeatCustomers / $jobsCompleted) * 100, 2)
            : 0.0;

        return $this->success([
            'id' => $worker->id,
            'name' => $worker->user->name ?? $worker->display_name,
            'photo_url' => $worker->user->avatar ?? null,
            'rating' => (float) ($worker->rating_average ?? 0),
            'jobs_completed' => $jobsCompleted,
            'member_since' => $worker->created_at?->toIso8601String(),
            'repeat_customer_rate' => $repeatCustomerRate,
            'languages' => [],
            'services' => $worker->workerServices
                ->map(fn ($workerService): ?array => $workerService->service !== null ? [
                    'id' => $workerService->service->id,
                    'name' => $workerService->service->name,
                ] : null)
                ->filter()
                ->values()
                ->all(),
            'verification' => [
                'status' => $worker->approval_status->value,
                'valid_until' => null,
            ],
        ]);
    }

    public function reviews(Request $request, WorkerProfile $worker): JsonResponse
    {
        abort_unless($worker->approval_status === WorkerApprovalStatus::Approved, 404);

        $validated = $request->validate([
            'per_page' => ['sometimes', 'integer', 'min:1', 'max:50'],
        ]);

        $paginator = CustomerReview::query()
            ->with('customer:id,name')
            ->where('worker_profile_id', $worker->id)
            ->where('is_published', true)
            ->latest('id')
            ->paginate((int) ($validated['per_page'] ?? 20));

        $reviews = collect($paginator->items())
            ->map(function (CustomerReview $review): array {
                $name = trim((string) ($review->customer?->name ?? ''));
                $parts = preg_split('/\s+/', $name) ?: [];
                $firstName = $parts[0] ?? 'Customer';
                $initial = count($parts) > 1 ? mb_substr($parts[count($parts) - 1], 0, 1).'.' : '';

                return [
                    'rating' => $review->rating,
                    'comment' => $review->comment,
                    'tags' => $review->tags ?? [],
                    'reviewer' => trim($firstName.' '.$initial),
                    'created_at' => $review->created_at?->toIso8601String(),
                ];
            })
            ->values();

        return $this->success($reviews, [
            'current_page' => $paginator->currentPage(),
            'last_page' => $paginator->lastPage(),
            'per_page' => $paginator->perPage(),
            'total' => $paginator->total(),
        ]);
    }

    public function show(WorkerProfile $worker): JsonResponse
    {
        $worker->loadMissing('user:id,name');

        return $this->success([
            'worker_id' => $worker->id,
            'name' => $worker->user->name ?? $worker->display_name,
            'rating_average' => (float) ($worker->rating_average ?? 0),
            'rating_count' => (int) ($worker->rating_count ?? 0),
            'identity_verified' => $worker->approval_status->value === 'approved',
            'background_check_verified' => $worker->approved_at !== null,
            'verified_at' => $worker->approved_at?->toIso8601String(),
        ]);
    }
}
