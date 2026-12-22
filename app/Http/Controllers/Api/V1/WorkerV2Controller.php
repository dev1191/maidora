<?php

declare(strict_types=1);

namespace App\Http\Controllers\Api\V1;

use App\Domain\Booking\Models\Booking;
use App\Domain\Booking\Models\BookingStatusHistory;
use App\Domain\Compensation\Models\WorkerCompensationPlan;
use App\Domain\Compensation\Models\WorkerCompensationPlanAssignment;
use App\Domain\Compensation\Models\WorkerEarningEntry;
use App\Domain\Compensation\Models\WorkerShift;
use App\Domain\Support\Models\BookingIssue;
use App\Domain\Support\Models\BookingWorkerReview;
use App\Domain\Worker\Models\WorkerProfile;
use App\Enums\BookingStatus;
use App\Settings\GeneralSettings;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;

class WorkerV2Controller extends ApiController
{
    public function availability(Request $request): JsonResponse
    {
        $worker = $this->resolveWorker($request);

        return $this->success([
            'working_hours' => $worker->working_hours ?? [
                'mon' => ['start' => '08:00', 'end' => '20:00'],
                'tue' => ['start' => '08:00', 'end' => '20:00'],
                'wed' => ['start' => '08:00', 'end' => '20:00'],
                'thu' => ['start' => '08:00', 'end' => '20:00'],
                'fri' => ['start' => '08:00', 'end' => '20:00'],
                'sat' => ['start' => '08:00', 'end' => '20:00'],
                'sun' => ['start' => '08:00', 'end' => '20:00'],
            ],
            'lunch_start' => $worker->lunch_start ?? '13:00',
            'lunch_end' => $worker->lunch_end ?? '14:00',
        ]);
    }

    public function today(Request $request, GeneralSettings $settings): JsonResponse
    {
        $worker = $this->resolveWorker($request);
        $today = now()->toDateString();

        $shift = WorkerShift::query()
            ->where('worker_profile_id', $worker->id)
            ->whereDate('shift_date', $today)
            ->first();

        $firstJob = Booking::query()
            ->whereHas('activeAssignment', fn ($q) => $q->where('worker_id', $worker->id))
            ->whereDate('scheduled_start_at', $today)
            ->orderBy('scheduled_start_at')
            ->first();

        return $this->success([
            'date' => $today,
            'working_hours' => $worker->working_hours,
            'lunch_start' => $worker->lunch_start ?? '13:00',
            'lunch_end' => $worker->lunch_end ?? '14:00',
            'in_lunch' => now()->format('H:i') >= ($worker->lunch_start ?? '13:00') && now()->format('H:i') < ($worker->lunch_end ?? '14:00'),
            'grace_time_minutes' => $settings->grace_time_minutes,
            'checked_in' => $shift?->checked_in_at !== null,
            'checked_in_at' => $shift?->checked_in_at?->toIso8601String(),
            'first_job' => $firstJob ? [
                'id' => $firstJob->id,
                'booking_number' => $firstJob->booking_number,
                'scheduled_start_at' => $firstJob->scheduled_start_at?->toIso8601String(),
            ] : null,
        ]);
    }

    public function attendanceCheckIn(Request $request): JsonResponse
    {
        $worker = $this->resolveWorker($request);
        $today = now()->toDateString();

        $shift = WorkerShift::query()
            ->where('worker_profile_id', $worker->id)
            ->whereDate('shift_date', $today)
            ->first();

        if (! $shift) {
            $shift = WorkerShift::query()->create([
                'worker_profile_id' => $worker->id,
                'shift_date' => $today,
                'scheduled_start_at' => now()->startOfDay()->addHours(8),
                'scheduled_end_at' => now()->startOfDay()->addHours(20),
                'checked_in_at' => now(),
                'status' => 'checked_in',
            ]);
        } else {
            $shift->update([
                'checked_in_at' => $shift->checked_in_at ?? now(),
                'status' => 'checked_in',
            ]);
        }

        return $this->success([
            'shift_id' => $shift->id,
            'checked_in_at' => $shift->checked_in_at?->toIso8601String(),
            'status' => $shift->status,
        ]);
    }

    public function plan(Request $request): JsonResponse
    {
        $worker = $this->resolveWorker($request);

        $assignment = WorkerCompensationPlanAssignment::query()
            ->where('worker_profile_id', $worker->id)
            ->whereDate('effective_from', '<=', now()->toDateString())
            ->where(function ($q): void {
                $q->whereNull('effective_to')->orWhereDate('effective_to', '>=', now()->toDateString());
            })
            ->with('plan')
            ->latest('effective_from')
            ->first();

        return $this->success([
            'plan' => $assignment?->plan ? [
                'id' => $assignment->plan->id,
                'code' => $assignment->plan->code,
                'name' => $assignment->plan->name,
                'pay_model' => $assignment->plan->pay_model->value,
                'per_shift_flat_minor' => $assignment->plan->per_shift_flat_minor,
                'currency' => $assignment->plan->currency,
            ] : null,
            'effective_from' => $assignment?->effective_from?->toDateString(),
        ]);
    }

    public function leaveIndex(Request $request): JsonResponse
    {
        $worker = $this->resolveWorker($request);

        $leaves = DB::table('worker_leaves')
            ->where('worker_profile_id', $worker->id)
            ->whereDate('leave_date', '>=', now()->toDateString())
            ->orderBy('leave_date')
            ->get();

        return $this->success([
            'leave_balance' => 12,
            'upcoming_leaves' => $leaves,
        ]);
    }

    public function leaveStore(Request $request): JsonResponse
    {
        $worker = $this->resolveWorker($request);

        $validated = $request->validate([
            'leave_date' => ['required', 'date', 'after:today'],
            'reason' => ['nullable', 'string', 'max:255'],
        ]);

        $date = Carbon::parse($validated['leave_date'])->toDateString();

        $id = DB::table('worker_leaves')->insertGetId([
            'worker_profile_id' => $worker->id,
            'leave_date' => $date,
            'reason' => $validated['reason'] ?? null,
            'status' => 'approved',
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        return $this->success([
            'id' => $id,
            'leave_date' => $date,
            'status' => 'approved',
        ], [], 201);
    }

    public function plans(): JsonResponse
    {
        $plans = WorkerCompensationPlan::query()
            ->where('active', true)
            ->orderBy('per_shift_flat_minor')
            ->get(['id', 'code', 'name', 'pay_model', 'per_shift_flat_minor', 'currency']);

        return $this->success(['plans' => $plans]);
    }

    public function attendanceRules(GeneralSettings $settings): JsonResponse
    {
        return $this->success([
            'grace_time_minutes' => $settings->grace_time_minutes,
            'on_time_bonus_minor' => $settings->on_time_bonus_minor,
            'late_penalty_minor' => $settings->late_penalty_minor,
            'absent_penalty_minor' => $settings->absent_penalty_minor,
            'rules' => [
                'Check in inside your assigned work area before shift start.',
                'Breaks are taken during the admin-set 1-hour lunch window.',
                'Apply for leave at least 1 day in advance.',
            ],
        ]);
    }

    public function acceptAttendanceRules(Request $request): JsonResponse
    {
        $worker = $this->resolveWorker($request);
        $acceptedAt = now();
        $worker->update(['attendance_rules_accepted_at' => $acceptedAt]);

        return $this->success([
            'accepted_at' => $acceptedAt->toIso8601String(),
        ]);
    }

    public function dayStart(Request $request): JsonResponse
    {
        $worker = $this->resolveWorker($request);
        $now = now();

        $shift = WorkerShift::query()
            ->where('worker_profile_id', $worker->id)
            ->whereDate('shift_date', $now->toDateString())
            ->first();

        if ($shift && $shift->check_in_at === null) {
            $shift->update(['check_in_at' => $now]);
        }

        return $this->success([
            'worker_id' => $worker->id,
            'shift_id' => $shift !== null ? $shift->id : null,
            'started_at' => ($shift !== null && $shift->check_in_at !== null ? $shift->check_in_at : $now)->toIso8601String(),
        ]);
    }

    public function dayDelay(Request $request): JsonResponse
    {
        $worker = $this->resolveWorker($request);
        $validated = $request->validate([
            'delay_minutes' => ['required', 'integer', 'min:1', 'max:180'],
            'delay_reason' => ['nullable', 'string', 'max:255'],
        ]);

        $shift = WorkerShift::query()
            ->where('worker_profile_id', $worker->id)
            ->whereDate('shift_date', now()->toDateString())
            ->first();

        if ($shift) {
            $shift->update([
                'delay_minutes' => $validated['delay_minutes'],
                'delay_reason' => $validated['delay_reason'] ?? null,
            ]);
        }

        return $this->success([
            'delay_minutes' => $validated['delay_minutes'],
            'delay_reason' => $validated['delay_reason'] ?? null,
        ]);
    }

    public function attendanceHistory(Request $request): JsonResponse
    {
        $worker = $this->resolveWorker($request);
        $shifts = WorkerShift::query()
            ->where('worker_profile_id', $worker->id)
            ->latest('shift_date')
            ->limit(31)
            ->get(['id', 'shift_date', 'status', 'checked_in_at', 'checked_out_at', 'delay_minutes', 'appeal_status']);

        return $this->success(['attendance' => $shifts]);
    }

    public function leaveDestroy(Request $request, int $leave): JsonResponse
    {
        $worker = $this->resolveWorker($request);

        $deleted = DB::table('worker_leaves')
            ->where('id', $leave)
            ->where('worker_profile_id', $worker->id)
            ->whereDate('leave_date', '>', now()->toDateString())
            ->delete();

        if ($deleted === 0) {
            abort(404);
        }

        return $this->success(null);
    }

    public function bookingEta(Request $request, Booking $booking): JsonResponse
    {
        $worker = $this->resolveWorker($request);
        $assignment = $booking->activeAssignment;
        if ($assignment === null || $assignment->worker_id !== $worker->id) {
            abort(403, 'You are not assigned to this booking.');
        }

        $validated = $request->validate([
            'eta_minutes' => ['required', 'integer', 'min:1', 'max:120'],
        ]);

        $updatedAt = now();
        $assignment->update([
            'eta_minutes' => (int) $validated['eta_minutes'],
            'eta_updated_at' => $updatedAt,
        ]);

        return $this->success([
            'booking_id' => $booking->id,
            'eta_minutes' => (int) $validated['eta_minutes'],
            'eta_at' => $updatedAt->copy()->addMinutes((int) $validated['eta_minutes'])->toIso8601String(),
            'updated_at' => $updatedAt->toIso8601String(),
        ]);
    }

    public function bookingRelease(Request $request, Booking $booking): JsonResponse
    {
        $worker = $this->resolveWorker($request);
        if ($booking->activeAssignment?->worker_id !== $worker->id) {
            abort(403, 'You are not assigned to this booking.');
        }

        if (! in_array($booking->status, [BookingStatus::Assigned, BookingStatus::Arrived], true)) {
            return $this->error('This booking cannot be released in its current state.', status: 422);
        }

        $booking->update(['status' => BookingStatus::Searching]);

        return $this->success([
            'booking_id' => $booking->id,
            'status' => $booking->status->value,
        ]);
    }

    public function bookingNoShow(Request $request, Booking $booking): JsonResponse
    {
        $worker = $this->resolveWorker($request);
        if ($booking->activeAssignment?->worker_id !== $worker->id) {
            abort(403, 'You are not assigned to this booking.');
        }

        if (! in_array($booking->status, [BookingStatus::Assigned, BookingStatus::Accepted, BookingStatus::Arriving, BookingStatus::Arrived], true)) {
            return $this->error('A no-show can only be reported before the service starts.', status: 422);
        }

        $reportedAt = now();

        DB::transaction(function () use ($booking, $worker, $reportedAt): void {
            $booking->update([
                'no_show_reported_at' => $reportedAt,
                'no_show_reported_by' => $worker->id,
            ]);

            BookingStatusHistory::query()->create([
                'booking_id' => $booking->id,
                'from_status' => $booking->status->value,
                'to_status' => $booking->status->value,
                'actor_type' => 'worker',
                'actor_id' => $worker->user_id,
                'reason_code' => 'no_show_reported',
                'metadata' => ['worker_profile_id' => $worker->id],
                'created_at' => $reportedAt,
            ]);
        });

        return $this->success([
            'booking_id' => $booking->id,
            'reported_at' => $reportedAt->toIso8601String(),
            'reported_by_worker_id' => $worker->id,
        ]);
    }

    public function statement(Request $request, string $date): JsonResponse
    {
        $worker = $this->resolveWorker($request);
        $targetDate = Carbon::parse($date)->toDateString();

        $entries = WorkerEarningEntry::query()
            ->where('worker_profile_id', $worker->id)
            ->whereDate('earned_on', $targetDate)
            ->get(['id', 'source_type', 'amount_minor', 'currency', 'notes']);

        return $this->success([
            'date' => $targetDate,
            'total_minor' => (int) $entries->sum('amount_minor'),
            'entries' => $entries,
        ]);
    }

    public function updateAvailability(Request $request): JsonResponse
    {
        $worker = $this->resolveWorker($request);
        $validated = $request->validate([
            'instant_enabled' => ['required', 'boolean'],
        ]);

        return $this->success([
            'worker_id' => $worker->id,
            'instant_enabled' => $validated['instant_enabled'],
        ]);
    }

    public function attendanceAppeal(Request $request, WorkerShift $attendance): JsonResponse
    {
        $worker = $this->resolveWorker($request);
        if ($attendance->worker_profile_id !== $worker->id) {
            abort(403);
        }

        $validated = $request->validate([
            'appeal_reason' => ['required', 'string', 'max:500'],
        ]);

        $attendance->update([
            'appeal_reason' => $validated['appeal_reason'],
            'appeal_status' => 'pending',
        ]);

        return $this->success([
            'attendance_id' => $attendance->id,
            'appeal_status' => 'pending',
        ]);
    }

    public function ratings(Request $request): JsonResponse
    {
        $worker = $this->resolveWorker($request);

        $reviews = BookingWorkerReview::query()
            ->where('worker_profile_id', $worker->id)
            ->latest('id')
            ->limit(30)
            ->get(['id', 'booking_id', 'rating', 'comment', 'created_at']);

        return $this->success([
            'rating_average' => (float) $worker->rating_average,
            'reviews' => $reviews,
        ]);
    }

    public function regulars(Request $request): JsonResponse
    {
        $worker = $this->resolveWorker($request);

        $regulars = Booking::query()
            ->whereHas('activeAssignment', fn ($q) => $q->where('worker_profile_id', $worker->id))
            ->selectRaw('customer_id, COUNT(*) as visits_count')
            ->groupBy('customer_id')
            ->havingRaw('COUNT(*) >= 2')
            ->orderByDesc('visits_count')
            ->limit(20)
            ->get();

        return $this->success(['regulars' => $regulars]);
    }

    public function issueShow(Request $request, BookingIssue $issue): JsonResponse
    {
        $worker = $this->resolveWorker($request);
        if ($issue->worker_profile_id !== $worker->id) {
            abort(403, 'You do not have access to this issue.');
        }

        return $this->success(['issue' => $issue]);
    }

    public function issueReply(Request $request, BookingIssue $issue): JsonResponse
    {
        $worker = $this->resolveWorker($request);
        if ($issue->worker_profile_id !== $worker->id) {
            abort(403, 'You do not have access to this issue.');
        }

        $validated = $request->validate([
            'reply' => ['required', 'string', 'max:1000'],
        ]);

        $repliedAt = now();
        $entry = "[Worker #{$worker->id} @ {$repliedAt->toIso8601String()}]: {$validated['reply']}";
        $notes = filled($issue->resolution_notes)
            ? $issue->resolution_notes."\n".$entry
            : $entry;

        $issue->update(['resolution_notes' => $notes]);

        return $this->success([
            'issue_id' => $issue->id,
            'reply' => $validated['reply'],
            'replied_at' => $repliedAt->toIso8601String(),
        ]);
    }

    private function resolveWorker(Request $request): WorkerProfile
    {
        return WorkerProfile::query()
            ->where('user_id', $request->user()->id)
            ->firstOrFail();
    }
}
