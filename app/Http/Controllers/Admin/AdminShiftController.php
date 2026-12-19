<?php

namespace App\Http\Controllers\Admin;

use App\Domain\Compensation\Actions\ApproveShiftAttendanceAction;
use App\Domain\Compensation\Models\WorkerShift;
use App\Domain\Worker\Models\WorkerProfile;
use App\Domain\Zone\Models\ServiceZone;
use App\Enums\ShiftStatus;
use App\Http\Controllers\Controller;
use App\Models\User;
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
    public function index(Request $request): Response
    {
        Gate::authorize('compensation.manage');

        $status = trim((string) $request->string('status', 'all'));

        $shifts = WorkerShift::query()
            ->with(['worker:id,display_name,worker_code', 'zone:id,name,timezone'])
            ->when($status !== '' && $status !== 'all', fn ($query) => $query->where('status', $status))
            ->latest('shift_date')
            ->latest('id')
            ->paginate(20)
            ->withQueryString()
            ->through(fn (WorkerShift $shift): array => [
                'id' => $shift->id,
                'worker_name' => $shift->worker->display_name ?? 'Worker',
                'worker_code' => $shift->worker?->worker_code,
                'zone_name' => $shift->zone?->name,
                'shift_date' => $shift->shift_date->toDateString(),
                'scheduled_start_at' => $shift->scheduled_start_at->toIso8601String(),
                'scheduled_end_at' => $shift->scheduled_end_at->toIso8601String(),
                'check_in_at' => $shift->check_in_at?->toIso8601String(),
                'check_out_at' => $shift->check_out_at?->toIso8601String(),
                'eligible_minutes' => $shift->eligible_minutes,
                'status' => $shift->status->value,
                'rejection_reason' => $shift->rejection_reason,
            ]);

        $leaves = DB::table('worker_leaves')
            ->join('worker_profiles', 'worker_profiles.id', '=', 'worker_leaves.worker_profile_id')
            ->orderByDesc('worker_leaves.leave_date')
            ->limit(30)
            ->get([
                'worker_leaves.id',
                'worker_leaves.leave_date',
                'worker_leaves.reason',
                'worker_leaves.status',
                'worker_profiles.display_name as worker_name',
                'worker_profiles.worker_code',
            ]);

        return Inertia::render('admin/shifts/index', [
            'shifts' => $shifts,
            'leaves' => $leaves,
            'statusFilter' => $status,
            'statuses' => array_map(fn (ShiftStatus $s): string => $s->value, ShiftStatus::cases()),
            'workers' => WorkerProfile::query()->orderBy('display_name')->get(['id', 'display_name', 'worker_code']),
            'zones' => ServiceZone::query()->where('active', true)->orderBy('name')->get(['id', 'name']),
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

        WorkerShift::query()->create([
            'worker_profile_id' => $validated['worker_profile_id'],
            'zone_id' => $validated['zone_id'] ?? null,
            'shift_date' => Carbon::parse($validated['shift_date'])->toDateString(),
            'scheduled_start_at' => Carbon::parse($validated['scheduled_start_at'])->utc(),
            'scheduled_end_at' => Carbon::parse($validated['scheduled_end_at'])->utc(),
            'status' => ShiftStatus::Scheduled,
        ]);

        return back()->with('success', 'Worker shift scheduled.');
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

        return back()->with('success', 'Shift attendance approved.');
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

        return back()->with('success', 'Shift attendance rejected.');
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

        $shift->update([
            'worker_profile_id' => $validated['worker_profile_id'] ?? $shift->worker_profile_id,
            'zone_id' => $validated['zone_id'] ?? $shift->zone_id,
            'shift_date' => isset($validated['shift_date']) ? Carbon::parse($validated['shift_date'])->toDateString() : $shift->shift_date,
            'scheduled_start_at' => isset($validated['scheduled_start_at']) ? Carbon::parse($validated['scheduled_start_at'])->utc() : $shift->scheduled_start_at,
            'scheduled_end_at' => isset($validated['scheduled_end_at']) ? Carbon::parse($validated['scheduled_end_at'])->utc() : $shift->scheduled_end_at,
            'status' => $validated['status'] ?? $shift->status,
        ]);

        return back()->with('success', 'Shift updated.');
    }

    public function destroy(WorkerShift $shift): RedirectResponse
    {
        Gate::authorize('compensation.manage');

        $shift->delete();

        return back()->with('success', 'Shift deleted.');
    }

    public function approveLeave(int $leave): RedirectResponse
    {
        Gate::authorize('compensation.manage');

        DB::table('worker_leaves')
            ->where('id', $leave)
            ->update(['status' => 'approved', 'updated_at' => now()]);

        return back()->with('success', 'Leave approved.');
    }

    public function rejectLeave(int $leave): RedirectResponse
    {
        Gate::authorize('compensation.manage');

        DB::table('worker_leaves')
            ->where('id', $leave)
            ->update(['status' => 'rejected', 'updated_at' => now()]);

        return back()->with('success', 'Leave rejected.');
    }

    public function approveAppeal(WorkerShift $shift): RedirectResponse
    {
        Gate::authorize('compensation.manage');

        $shift->update([
            'appeal_status' => 'approved',
            'status' => ShiftStatus::Approved,
        ]);

        return back()->with('success', 'Attendance appeal approved.');
    }

    public function rejectAppeal(WorkerShift $shift): RedirectResponse
    {
        Gate::authorize('compensation.manage');

        $shift->update([
            'appeal_status' => 'rejected',
        ]);

        return back()->with('success', 'Attendance appeal rejected.');
    }
}
