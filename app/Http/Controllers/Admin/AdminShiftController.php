<?php

namespace App\Http\Controllers\Admin;

use App\Domain\Compensation\Actions\ApproveShiftAttendanceAction;
use App\Domain\Compensation\Jobs\BulkApproveShiftsJob;
use App\Domain\Compensation\Models\WorkerLeave;
use App\Domain\Compensation\Models\WorkerShift;
use App\Domain\Zone\Models\ServiceZone;
use App\Enums\ShiftStatus;
use App\Http\Controllers\Controller;
use App\Models\User;
use App\Queries\LeaveListQuery;
use App\Queries\ShiftListQuery;
use App\Settings\GeneralSettings;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class AdminShiftController extends Controller
{
    public function index(Request $request, ShiftListQuery $query): Response
    {
        Gate::authorize('compensation.manage');

        return Inertia::render('admin/shifts/index', [
            'shifts' => $query->paginate($request, 20),
            'stats' => $query->stats(),
            'filters' => $query->filters($request, ['search', 'status', 'zone_id', 'date_from', 'date_to']),
            'statuses' => array_map(fn (ShiftStatus $s): string => $s->value, ShiftStatus::cases()),
            'zones' => ServiceZone::query()->where('active', true)->orderBy('name')->get(['id', 'name']),
        ]);
    }

    public function leaves(Request $request, LeaveListQuery $query): Response
    {
        Gate::authorize('compensation.manage');

        return Inertia::render('admin/shifts/leaves', [
            'leaves' => $query->paginate($request, 20),
            'filters' => $query->filters($request, ['search', 'status']),
            'statuses' => WorkerLeave::query()->distinct()->orderBy('status')->pluck('status')->all(),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        Gate::authorize('compensation.manage');

        $validated = $request->validate([
            'worker_profile_id' => ['required', 'exists:worker_profiles,id'],
            'zone_id' => ['nullable', 'exists:service_zones,id'],
            'shift_date' => ['required', 'date'],
            'scheduled_start_at' => ['required', 'date'],
            'scheduled_end_at' => ['required', 'date', 'after:scheduled_start_at'],
        ]);

        $tz = app(GeneralSettings::class)->default_timezone ?: 'UTC';

        WorkerShift::query()->create([
            'worker_profile_id' => $validated['worker_profile_id'],
            'zone_id' => $validated['zone_id'] ?? null,
            'shift_date' => Carbon::parse($validated['shift_date'], $tz)->toDateString(),
            'scheduled_start_at' => Carbon::parse($validated['scheduled_start_at'], $tz)->utc(),
            'scheduled_end_at' => Carbon::parse($validated['scheduled_end_at'], $tz)->utc(),
            'status' => ShiftStatus::Scheduled,
        ]);

        return back()->with('success', __('messages.shift.scheduled'));
    }

    public function bulkApprove(Request $request): RedirectResponse
    {
        Gate::authorize('compensation.manage');

        $validated = $request->validate([
            'shift_ids' => ['required', 'array', 'min:1'],
            'shift_ids.*' => ['integer', 'exists:worker_shifts,id'],
        ]);

        /** @var User $actor */
        $actor = $request->user();
        $count = count($validated['shift_ids']);

        BulkApproveShiftsJob::dispatch(
            shiftIds: array_map('intval', $validated['shift_ids']),
            approverId: $actor->id,
        );

        return back()->with('success', __('messages.shift.bulk_approve_queued', ['count' => $count]));
    }

    public function approve(
        Request $request,
        WorkerShift $shift,
        ApproveShiftAttendanceAction $action,
    ): RedirectResponse {
        Gate::authorize('compensation.manage');

        $validated = $request->validate([
            'eligible_minutes' => ['nullable', 'integer', 'min:0', 'max:1440'],
        ]);

        /** @var User $actor */
        $actor = $request->user();
        $action->execute(
            shift: $shift,
            approver: $actor,
            approved: true,
            overrideEligibleMinutes: $validated['eligible_minutes'] ?? null,
        );

        return back()->with('success', __('messages.shift.approved'));
    }

    public function reject(
        Request $request,
        WorkerShift $shift,
        ApproveShiftAttendanceAction $action,
    ): RedirectResponse {
        Gate::authorize('compensation.manage');

        $validated = $request->validate([
            'rejection_reason' => ['required', 'string', 'max:255'],
        ]);

        /** @var User $actor */
        $actor = $request->user();
        $action->execute(
            shift: $shift,
            approver: $actor,
            approved: false,
            rejectionReason: $validated['rejection_reason'],
        );

        return back()->with('success', __('messages.shift.rejected'));
    }

    public function update(Request $request, WorkerShift $shift): RedirectResponse
    {
        Gate::authorize('compensation.manage');

        $validated = $request->validate([
            'worker_profile_id' => ['sometimes', 'required', 'integer', 'exists:worker_profiles,id'],
            'zone_id' => ['nullable', 'integer', 'exists:service_zones,id'],
            'shift_date' => ['sometimes', 'required', 'date'],
            'scheduled_start_at' => ['sometimes', 'required', 'date'],
            'scheduled_end_at' => ['sometimes', 'required', 'date', 'after:scheduled_start_at'],
            'status' => ['sometimes', Rule::enum(ShiftStatus::class)],
        ]);

        $tz = app(GeneralSettings::class)->default_timezone ?: 'UTC';

        $shift->update([
            'worker_profile_id' => $validated['worker_profile_id'] ?? $shift->worker_profile_id,
            'zone_id' => $validated['zone_id'] ?? $shift->zone_id,
            'shift_date' => isset($validated['shift_date']) ? Carbon::parse($validated['shift_date'], $tz)->toDateString() : $shift->shift_date,
            'scheduled_start_at' => isset($validated['scheduled_start_at']) ? Carbon::parse($validated['scheduled_start_at'], $tz)->utc() : $shift->scheduled_start_at,
            'scheduled_end_at' => isset($validated['scheduled_end_at']) ? Carbon::parse($validated['scheduled_end_at'], $tz)->utc() : $shift->scheduled_end_at,
            'status' => $validated['status'] ?? $shift->status,
        ]);

        return back()->with('success', __('messages.shift.updated'));
    }

    public function destroy(WorkerShift $shift): RedirectResponse
    {
        Gate::authorize('compensation.manage');

        $shift->delete();

        return back()->with('success', __('messages.shift.deleted'));
    }

    public function approveLeave(int $leave): RedirectResponse
    {
        Gate::authorize('compensation.manage');

        DB::table('worker_leaves')
            ->where('id', $leave)
            ->update(['status' => 'approved', 'updated_at' => now()]);

        return back()->with('success', __('messages.shift.leave_approved'));
    }

    public function rejectLeave(int $leave): RedirectResponse
    {
        Gate::authorize('compensation.manage');

        DB::table('worker_leaves')
            ->where('id', $leave)
            ->update(['status' => 'rejected', 'updated_at' => now()]);

        return back()->with('success', __('messages.shift.leave_rejected'));
    }

    public function approveAppeal(WorkerShift $shift): RedirectResponse
    {
        Gate::authorize('compensation.manage');

        $shift->update([
            'appeal_status' => 'approved',
            'status' => ShiftStatus::Approved,
        ]);

        return back()->with('success', __('messages.shift.appeal_approved'));
    }

    public function rejectAppeal(WorkerShift $shift): RedirectResponse
    {
        Gate::authorize('compensation.manage');

        $shift->update([
            'appeal_status' => 'rejected',
        ]);

        return back()->with('success', __('messages.shift.appeal_rejected'));
    }
}
