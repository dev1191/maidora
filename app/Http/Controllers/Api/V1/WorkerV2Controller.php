<?php

declare(strict_types=1);

namespace App\Http\Controllers\Api\V1;

use App\Domain\Booking\Actions\TransitionBookingStatusAction;
use App\Domain\Booking\Models\Booking;
use App\Domain\Booking\Models\BookingStatusHistory;
use App\Domain\Compensation\Models\WorkerCompensationPlan;
use App\Domain\Compensation\Models\WorkerCompensationPlanAssignment;
use App\Domain\Compensation\Models\WorkerEarningEntry;
use App\Domain\Compensation\Models\WorkerShift;
use App\Domain\Dispatch\Jobs\DispatchBookingJob;
use App\Domain\Dispatch\Models\BookingAssignment;
use App\Domain\ServiceExecution\Services\BookingVerificationService;
use App\Domain\Support\Models\BookingIssue;
use App\Domain\Support\Models\BookingWorkerReview;
use App\Domain\Worker\Models\WorkerProfile;
use App\Domain\Zone\Actions\ResolveServiceZoneAction;
use App\Enums\BookingAssignmentStatus;
use App\Enums\BookingStatus;
use App\Enums\WorkerApprovalStatus;
use App\Enums\WorkerAvailabilityStatus;
use App\Settings\GeneralSettings;
use App\Settings\WorkerSettings;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class WorkerV2Controller extends ApiController
{
    public function availability(Request $request, WorkerSettings $workerSettings): JsonResponse
    {
        $worker = $this->resolveWorker($request);

        return $this->success([
            'working_hours' => $worker->working_hours ?? $workerSettings->default_working_hours,
            'lunch_start' => $worker->lunch_start ?? $workerSettings->default_lunch_start,
            'lunch_end' => $worker->lunch_end ?? $workerSettings->default_lunch_end,
            'instant_enabled' => (bool) ($worker->instant_enabled ?? false),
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

        $onLeaveToday = DB::table('worker_leaves')
            ->where('worker_profile_id', $worker->id)
            ->whereDate('leave_date', $today)
            ->where('status', 'approved')
            ->exists();

        $visitsToday = Booking::query()
            ->whereHas('activeAssignment', fn ($q) => $q->where('worker_id', $worker->id))
            ->whereDate('scheduled_start_at', $today)
            ->count();

        $attendanceMonthCount = WorkerShift::query()
            ->where('worker_profile_id', $worker->id)
            ->whereNotNull('check_in_at')
            ->whereYear('shift_date', now()->year)
            ->whereMonth('shift_date', now()->month)
            ->count();

        $status = $onLeaveToday
            ? 'on_leave'
            : ($shift?->check_in_at !== null
                ? 'present'
                : ($shift?->status === 'absent' ? 'absent' : 'not_started'));

        $firstJob = Booking::query()
            ->whereHas('activeAssignment', fn ($q) => $q->where('worker_id', $worker->id))
            ->whereDate('scheduled_start_at', $today)
            ->orderBy('scheduled_start_at')
            ->first();

        return $this->success([
            'date' => $today,
            'status' => $status,
            'working_hours' => $worker->working_hours,
            'start_time' => $shift?->scheduled_start_at?->toIso8601String(),
            'cutoff_time' => $shift?->scheduled_start_at?->copy()->addMinutes((int) $settings->grace_time_minutes)->toIso8601String(),
            'lunch_start' => $worker->lunch_start ?? '13:00',
            'lunch_end' => $worker->lunch_end ?? '14:00',
            'in_lunch' => now()->format('H:i') >= ($worker->lunch_start ?? '13:00') && now()->format('H:i') < ($worker->lunch_end ?? '14:00'),
            'grace_time_minutes' => $settings->grace_time_minutes,
            'checked_in' => $shift?->check_in_at !== null,
            'checked_in_at' => $shift?->check_in_at?->toIso8601String(),
            'visits_today' => $visitsToday,
            'attendance_month_count' => $attendanceMonthCount,
            'work_area' => $worker->homeZone ? [
                'id' => $worker->homeZone->id,
                'name' => $worker->homeZone->name,
            ] : null,
            'first_job' => $firstJob ? [
                'id' => $firstJob->id,
                'booking_number' => $firstJob->booking_number,
                'scheduled_start_at' => $firstJob->scheduled_start_at?->toIso8601String(),
            ] : null,
        ]);
    }

    public function attendanceCheckIn(Request $request, ResolveServiceZoneAction $resolveZone): JsonResponse
    {
        $worker = $this->resolveWorker($request);
        $this->assertApproved($worker);
        $validated = $request->validate([
            'latitude' => ['nullable', 'numeric', 'between:-90,90', 'required_with:longitude'],
            'longitude' => ['nullable', 'numeric', 'between:-180,180', 'required_with:latitude'],
        ]);
        $this->assertWithinWorkArea($worker, $validated, $resolveZone);
        $tz = default_timezone();
        $localNow = now($tz);
        $today = $localNow->toDateString();

        $shift = WorkerShift::query()
            ->where('worker_profile_id', $worker->id)
            ->whereDate('shift_date', $today)
            ->first();

        $location = [
            'check_in_latitude' => $validated['latitude'] ?? null,
            'check_in_longitude' => $validated['longitude'] ?? null,
        ];

        if (! $shift) {
            $workingHours = $worker->working_hours ?? app(WorkerSettings::class)->default_working_hours;
            $dayKey = strtolower($localNow->format('D'));
            $dayHours = is_array($workingHours) ? ($workingHours[$dayKey] ?? null) : null;

            $scheduledStartAt = ! empty($dayHours['start'])
                ? Carbon::parse($today.' '.$dayHours['start'], $tz)->utc()
                : $localNow->copy()->startOfDay()->addHours(8)->utc();

            $scheduledEndAt = ! empty($dayHours['end'])
                ? Carbon::parse($today.' '.$dayHours['end'], $tz)->utc()
                : $localNow->copy()->startOfDay()->addHours(20)->utc();

            $shift = WorkerShift::query()->create([
                'worker_profile_id' => $worker->id,
                'shift_date' => $today,
                'scheduled_start_at' => $scheduledStartAt,
                'scheduled_end_at' => $scheduledEndAt,
                'check_in_at' => now()->utc(),
                'status' => 'checked_in',
                ...$location,
            ]);
        } else {
            $shift->update([
                'check_in_at' => $shift->check_in_at ?? now()->utc(),
                'status' => 'checked_in',
                ...$location,
            ]);
        }

        $worker->update(['availability_status' => WorkerAvailabilityStatus::Online]);

        return $this->success([
            'shift_id' => $shift->id,
            'checked_in_at' => $shift->check_in_at?->toIso8601String(),
            'status' => $shift->status,
            'online' => true,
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
            'earliest_date' => now()->addDay()->toDateString(),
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

    public function attendanceRules(Request $request, GeneralSettings $settings): JsonResponse
    {
        $worker = $request->user()?->workerProfile;

        return $this->success([
            'accepted_at' => $worker?->attendance_rules_accepted_at,
            'grace_time_minutes' => (int) $settings->grace_time_minutes,
            'on_time_bonus_minor' => (int) $settings->on_time_bonus_minor,
            'late_penalty_minor' => (int) $settings->late_penalty_minor,
            'absent_penalty_minor' => (int) $settings->absent_penalty_minor,
            'leave_notice_days' => 1,
            'leave_days_per_month' => 12,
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

    public function dayStart(Request $request, ResolveServiceZoneAction $resolveZone): JsonResponse
    {
        $worker = $this->resolveWorker($request);
        $this->assertApproved($worker);
        $validated = $request->validate([
            'latitude' => ['nullable', 'numeric', 'between:-90,90', 'required_with:longitude'],
            'longitude' => ['nullable', 'numeric', 'between:-180,180', 'required_with:latitude'],
        ]);
        $this->assertWithinWorkArea($worker, $validated, $resolveZone);
        $now = now();

        $shift = WorkerShift::query()
            ->where('worker_profile_id', $worker->id)
            ->whereDate('shift_date', $now->toDateString())
            ->first();

        if ($shift && $shift->check_in_at === null) {
            $shift->update([
                'check_in_at' => $now,
                'check_in_latitude' => $validated['latitude'] ?? null,
                'check_in_longitude' => $validated['longitude'] ?? null,
            ]);
        }

        $worker->update(['availability_status' => WorkerAvailabilityStatus::Online]);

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
        $query = WorkerShift::query()
            ->where('worker_profile_id', $worker->id);

        $month = (string) $request->query('month', '');
        if ($month !== '' && preg_match('/^\d{4}-\d{2}$/', $month) === 1) {
            $parsed = Carbon::createFromFormat('Y-m', $month);
            $query->whereYear('shift_date', $parsed->year)
                ->whereMonth('shift_date', $parsed->month);
        }

        $shifts = $query
            ->latest('shift_date')
            ->limit(31)
            ->get(['id', 'shift_date', 'status', 'check_in_at', 'check_out_at', 'delay_minutes', 'appeal_status']);

        return $this->success([
            'month' => $month !== '' ? $month : null,
            'attendance' => $shifts,
        ]);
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

    public function bookingRelease(Request $request, Booking $booking, TransitionBookingStatusAction $transition): JsonResponse
    {
        $worker = $this->resolveWorker($request);
        $activeAssignment = $booking->activeAssignment;
        if ($activeAssignment?->worker_id !== $worker->id) {
            abort(403, 'You are not assigned to this booking.');
        }

        if (! in_array($booking->status, [BookingStatus::Assigned, BookingStatus::Accepted, BookingStatus::Arriving, BookingStatus::Arrived], true)) {
            return $this->error('This booking cannot be released in its current state.', status: 422);
        }

        $validated = $request->validate([
            'reason' => ['nullable', 'string', 'max:500'],
        ]);

        $booking = DB::transaction(function () use ($booking, $activeAssignment, $worker, $transition, $validated): Booking {
            $activeAssignment->update([
                'status' => BookingAssignmentStatus::Cancelled,
                'responded_at' => now(),
                'rejection_reason' => $validated['reason'] ?? 'Released by worker',
            ]);

            $updated = $transition->execute(
                booking: $booking,
                toStatus: BookingStatus::Searching,
                actorType: 'worker',
                actorId: $worker->user_id,
                reasonCode: 'worker_released',
                metadata: [
                    'worker_profile_id' => $worker->id,
                    'reason' => $validated['reason'] ?? null,
                ],
            );

            $hasOtherActive = BookingAssignment::query()
                ->where('worker_id', $worker->id)
                ->where('id', '!=', $activeAssignment->id)
                ->whereIn('status', [BookingAssignmentStatus::Assigned->value, BookingAssignmentStatus::Accepted->value])
                ->exists();

            if (! $hasOtherActive && $worker->availability_status === WorkerAvailabilityStatus::Busy) {
                $worker->update(['availability_status' => WorkerAvailabilityStatus::Online]);
            }

            return $updated;
        });

        DispatchBookingJob::dispatch($booking->id)->afterCommit();

        return $this->success([
            'booking_id' => $booking->id,
            'status' => $booking->status->value,
            'reason' => $validated['reason'] ?? null,
        ]);
    }

    public function bookingNoShow(Request $request, Booking $booking, GeneralSettings $settings): JsonResponse
    {
        $worker = $this->resolveWorker($request);
        if ($booking->activeAssignment?->worker_id !== $worker->id) {
            abort(403, 'You are not assigned to this booking.');
        }

        if (! in_array($booking->status, [BookingStatus::Assigned, BookingStatus::Accepted, BookingStatus::Arriving, BookingStatus::Arrived], true)) {
            return $this->error('A no-show can only be reported before the service starts.', status: 422);
        }

        $arrivalAt = $booking->execution?->arrival_at;
        $waitMinutes = max(0, (int) $settings->door_wait_minutes);
        if ($arrivalAt !== null && $waitMinutes > 0 && $arrivalAt->copy()->addMinutes($waitMinutes)->isFuture()) {
            return $this->error("Please wait at least {$waitMinutes} minutes after arrival before reporting a no-show.", status: 422);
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

    public function startCodeRefresh(Request $request, Booking $booking, BookingVerificationService $verification): JsonResponse
    {
        $worker = $this->resolveWorker($request);

        // Worker must have an accepted assignment for this booking
        $assignment = BookingAssignment::query()
            ->where('booking_id', $booking->id)
            ->where('worker_id', $worker->id)
            ->where('status', BookingAssignmentStatus::Accepted->value)
            ->first();

        if (! $assignment) {
            return $this->error('You are not assigned to this booking.', status: 403);
        }

        // Limit to 3 start code refreshes per booking
        $refreshCount = BookingStatusHistory::query()
            ->where('booking_id', $booking->id)
            ->where('reason_code', 'start_code_refresh_requested')
            ->count();

        if ($refreshCount >= 3) {
            return $this->error('Start code refresh limit reached for this booking.', status: 429);
        }

        $verification->issueStartCode($booking);

        $requestedAt = now();

        BookingStatusHistory::query()->create([
            'booking_id' => $booking->id,
            'from_status' => $booking->status->value,
            'to_status' => $booking->status->value,
            'actor_type' => 'worker',
            'actor_id' => $worker->user_id,
            'reason_code' => 'start_code_refresh_requested',
            'created_at' => $requestedAt,
            'metadata' => [
                'worker_profile_id' => $worker->id,
                'requested_at' => $requestedAt->toIso8601String(),
            ],
        ]);

        return $this->success([
            'requested_at' => $requestedAt->toIso8601String(),
        ]);
    }

    public function statement(Request $request, string $date): JsonResponse
    {
        $worker = $this->resolveWorker($request);

        try {
            $targetDate = Carbon::createFromFormat('Y-m-d', $date)->toDateString();
        } catch (\Throwable) {
            throw ValidationException::withMessages([
                'date' => ['The date must be a valid date in Y-m-d format.'],
            ]);
        }

        $entries = WorkerEarningEntry::query()
            ->where('worker_profile_id', $worker->id)
            ->whereDate('earned_at', $targetDate)
            ->get(['id', 'source_type', 'amount_minor', 'currency', 'notes']);

        $shift = WorkerShift::query()
            ->where('worker_profile_id', $worker->id)
            ->whereDate('shift_date', $targetDate)
            ->first(['status', 'check_in_at']);

        $attendanceBadge = $shift?->check_in_at !== null
            ? 'present'
            : ($shift?->status === 'absent' ? 'absent' : null);

        $planName = WorkerCompensationPlanAssignment::query()
            ->where('worker_profile_id', $worker->id)
            ->whereDate('effective_from', '<=', $targetDate)
            ->where(function ($q) use ($targetDate): void {
                $q->whereNull('effective_to')->orWhereDate('effective_to', '>=', $targetDate);
            })
            ->with('plan:id,name')
            ->latest('effective_from')
            ->first()
            ?->plan?->name;

        return $this->success([
            'date' => $targetDate,
            'total_minor' => (int) $entries->sum('amount_minor'),
            'attendance_badge' => $attendanceBadge,
            'payout_date' => Carbon::parse($targetDate)->addDay()->toDateString(),
            'plan' => $planName,
            'entries' => $entries,
        ]);
    }

    public function updateAvailability(Request $request): JsonResponse
    {
        $worker = $this->resolveWorker($request);
        $validated = $request->validate([
            'instant_enabled' => ['required', 'boolean'],
        ]);

        $worker->update(['instant_enabled' => $validated['instant_enabled']]);

        return $this->success([
            'worker_id' => $worker->id,
            'instant_enabled' => (bool) $worker->fresh()->instant_enabled,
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

        $monthlyBreakdown = $reviews
            ->groupBy(fn (BookingWorkerReview $review): string => $review->created_at?->format('Y-m') ?? 'unknown')
            ->map(fn ($group, string $month): array => [
                'month' => $month,
                'count' => $group->count(),
                'average_rating' => round((float) $group->avg('rating'), 2),
            ])
            ->values();

        return $this->success([
            'rating_average' => (float) $worker->rating_average,
            'monthly_breakdown' => $monthlyBreakdown,
            'reviews' => $reviews,
        ]);
    }

    public function regulars(Request $request): JsonResponse
    {
        $worker = $this->resolveWorker($request);

        $regulars = Booking::query()
            ->whereHas('activeAssignment', fn ($q) => $q->where('worker_id', $worker->id))
            ->selectRaw('customer_id, COUNT(*) as visits_count, MAX(scheduled_start_at) as last_visit_at')
            ->groupBy('customer_id')
            ->havingRaw('COUNT(*) >= 2')
            ->orderByDesc('visits_count')
            ->limit(20)
            ->with('customer:id,name')
            ->get()
            ->map(fn (Booking $booking): array => [
                'customer_id' => $booking->customer_id,
                'customer_name' => $booking->customer->name ?? 'Customer',
                'visits_count' => (int) $booking->getAttribute('visits_count'),
                'last_visit_at' => $booking->getAttribute('last_visit_at') !== null ? Carbon::parse((string) $booking->getAttribute('last_visit_at'))->toIso8601String() : null,
            ])
            ->values();

        return $this->success(['regulars' => $regulars]);
    }

    public function issueShow(Request $request, BookingIssue $issue): JsonResponse
    {
        $worker = $this->resolveWorker($request);
        if ($issue->worker_profile_id !== $worker->id) {
            abort(403, 'You do not have access to this issue.');
        }

        $issue->loadMissing(['booking.customer:id,name']);

        return $this->success([
            'issue' => $issue,
            'customer_name' => $issue->booking?->customer?->name,
            'visit_time' => $issue->booking?->scheduled_start_at?->toIso8601String(),
            'respond_by' => $issue->created_at?->copy()->addHours(24)->toIso8601String(),
            'affects_rating' => false,
        ]);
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

    /**
     * When the app sends coordinates, the worker must be inside her home
     * zone's work area (geofence polygon or dispatch radius).
     *
     * @param  array{latitude?: mixed, longitude?: mixed}  $validated
     */
    private function assertWithinWorkArea(WorkerProfile $worker, array $validated, ResolveServiceZoneAction $resolveZone): void
    {
        if (! isset($validated['latitude'], $validated['longitude']) || $worker->home_zone_id === null) {
            return;
        }

        $resolved = $resolveZone->execute((float) $validated['latitude'], (float) $validated['longitude']);

        if (! $resolved['covered'] || $resolved['zone'] === null || $resolved['zone']->id !== $worker->home_zone_id) {
            throw ValidationException::withMessages([
                'latitude' => ['You are outside your work area.'],
            ]);
        }
    }

    private function assertApproved(WorkerProfile $worker): void
    {
        if ($worker->approval_status !== WorkerApprovalStatus::Approved) {
            throw ValidationException::withMessages([
                'status' => ['Only approved workers can go online.'],
            ]);
        }
    }

    private function resolveWorker(Request $request): WorkerProfile
    {
        return WorkerProfile::query()
            ->where('user_id', $request->user()->id)
            ->firstOrFail();
    }
}
