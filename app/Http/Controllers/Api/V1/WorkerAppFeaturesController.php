<?php

namespace App\Http\Controllers\Api\V1;

use App\Domain\Compensation\Models\WorkerCompensationPlanAssignment;
use App\Domain\Compensation\Models\WorkerShift;
use App\Models\User;
use App\Notifications\WorkerSosAlertNotification;
use Dedoc\Scramble\Attributes\Group;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Notification;
use Spatie\Permission\Models\Permission;

#[Group('Worker - SOS, Performance & Bonuses')]
class WorkerAppFeaturesController extends ApiController
{
    public function sos(Request $request): JsonResponse
    {
        /** @var User $user */
        $user = $request->user();
        $worker = $user->workerProfile;

        if ($worker === null) {
            return $this->error('Worker profile not found.', status: 404);
        }

        $validated = $request->validate([
            'booking_id' => ['nullable', 'integer', 'exists:bookings,id'],
            'latitude' => ['nullable', 'numeric', 'between:-90,90'],
            'longitude' => ['nullable', 'numeric', 'between:-180,180'],
            'notes' => ['nullable', 'string', 'max:500'],
        ]);

        $id = DB::table('worker_sos_alerts')->insertGetId([
            'worker_profile_id' => $worker->id,
            'booking_id' => $validated['booking_id'] ?? null,
            'latitude' => $validated['latitude'] ?? null,
            'longitude' => $validated['longitude'] ?? null,
            'notes' => $validated['notes'] ?? null,
            'status' => 'open',
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        $admins = Permission::query()->where('name', 'admin.access')->exists()
            ? User::permission('admin.access')->get()
            : collect();
        if ($admins->isNotEmpty()) {
            Notification::send($admins, new WorkerSosAlertNotification(
                alertId: $id,
                workerName: $worker->display_name ?? $user->name,
                bookingId: $validated['booking_id'] ?? null,
                notes: $validated['notes'] ?? null,
            ));
        }

        return $this->success(['sos_alert_id' => $id, 'status' => 'open'], status: 201);
    }

    public function performance(Request $request): JsonResponse
    {
        /** @var User $user */
        $user = $request->user();
        $worker = $user->workerProfile;

        if ($worker === null) {
            return $this->error('Worker profile not found.', status: 404);
        }

        return $this->success([
            'rating_average' => (float) ($worker->rating_average ?? 0),
            'rating_count' => (int) ($worker->rating_count ?? 0),
        ]);
    }

    public function bonusProgress(Request $request): JsonResponse
    {
        /** @var User $user */
        $user = $request->user();
        $worker = $user->workerProfile;

        if ($worker === null) {
            return $this->error('Worker profile not found.', status: 404);
        }

        $assignment = WorkerCompensationPlanAssignment::query()
            ->with('plan')
            ->where('worker_profile_id', $worker->id)
            ->latest('effective_from')
            ->first();

        $rules = $assignment?->plan->rules ?? [];

        $shiftsThisMonth = WorkerShift::query()
            ->where('worker_profile_id', $worker->id)
            ->where('shift_date', '>=', now()->startOfMonth()->toDateString())
            ->where('eligible_minutes', '>=', 480)
            ->count();

        return $this->success([
            'plan_name' => $assignment?->plan->name ?? 'Silver',
            'full_shifts_completed' => $shiftsThisMonth,
            'required_full_shifts' => (int) ($rules['required_full_shifts'] ?? 28),
            'current_rating' => (float) ($worker->rating_average ?? 0),
            'rating_bonus_threshold' => (float) ($rules['rating_bonus_threshold'] ?? 7),
        ]);
    }

    public function redCards(Request $request): JsonResponse
    {
        /** @var User $user */
        $user = $request->user();
        $worker = $user->workerProfile;

        if ($worker === null) {
            return $this->error('Worker profile not found.', status: 404);
        }

        $cards = DB::table('worker_red_cards')
            ->where('worker_profile_id', $worker->id)
            ->latest('id')
            ->get(['id', 'booking_id', 'reason', 'penalty_minor', 'created_at']);

        return $this->success([
            'count' => $cards->count(),
            'total_penalty_minor' => (int) $cards->sum('penalty_minor'),
            'items' => $cards,
        ]);
    }
}
