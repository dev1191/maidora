import { Head, router, useForm } from '@inertiajs/react';
import { StatusBadge } from '@/components/admin/status-badge';
import { AppButton } from '@/components/app-button';
import { AppDatePicker } from '@/components/app-date-picker';
import {
    DataTablePagination,
    type PaginatedResponse,
} from '@/components/tables/data-table-pagination';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { approve, index, reject, store } from '@/routes/admin/shifts';

type ShiftRow = {
    id: number;
    worker_name: string;
    worker_code: string | null;
    zone_name: string | null;
    shift_date: string;
    scheduled_start_at: string;
    scheduled_end_at: string;
    check_in_at: string | null;
    check_out_at: string | null;
    eligible_minutes: number;
    status: string;
    rejection_reason: string | null;
};

type LeaveRow = {
    id: number;
    leave_date: string;
    reason: string | null;
    status: string;
    worker_name: string;
    worker_code: string | null;
};

export default function AdminShiftsIndex({
    shifts,
    leaves = [],
    statusFilter,
    statuses,
    workers,
    zones,
}: {
    shifts: PaginatedResponse<ShiftRow>;
    leaves?: LeaveRow[];
    statusFilter: string;
    statuses: string[];
    workers: { id: number; display_name: string; worker_code: string }[];
    zones: { id: number; name: string }[];
}) {
    const form = useForm({
        worker_profile_id: workers[0]?.id ? String(workers[0].id) : '',
        zone_id: zones[0]?.id ? String(zones[0].id) : '',
        shift_date: new Date().toISOString().slice(0, 10),
        scheduled_start_at: `${new Date().toISOString().slice(0, 10)}T09:00`,
        scheduled_end_at: `${new Date().toISOString().slice(0, 10)}T17:00`,
    });

    return (
        <>
            <Head title="Worker Shifts" />

            <div className="max-w-8xl mx-auto flex w-full flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
                    <div className="space-y-1">
                        <h1 className="text-2xl font-semibold tracking-tight">
                            Worker Shifts & Attendance
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Schedule shifts, review check-in/check-out
                            attendance, and trigger shift earning calculations.
                        </p>
                    </div>
                    <select
                        className="h-9 rounded-md border border-input bg-background px-3 text-sm"
                        value={statusFilter}
                        onChange={(e) =>
                            router.get(
                                index.url({
                                    query: { status: e.target.value },
                                }),
                            )
                        }
                    >
                        <option value="all">All statuses</option>
                        {statuses.map((status) => (
                            <option key={status} value={status}>
                                {status}
                            </option>
                        ))}
                    </select>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Schedule Worker Shift</CardTitle>
                        <CardDescription>
                            Assign a worker to a scheduled shift window.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                form.post(store.url(), {
                                    preserveScroll: true,
                                });
                            }}
                            className="grid gap-4 sm:grid-cols-5"
                        >
                            <div className="space-y-1.5">
                                <Label htmlFor="worker_profile_id">
                                    Worker
                                </Label>
                                <select
                                    id="worker_profile_id"
                                    className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm"
                                    value={form.data.worker_profile_id}
                                    onChange={(e) =>
                                        form.setData(
                                            'worker_profile_id',
                                            e.target.value,
                                        )
                                    }
                                    required
                                >
                                    {workers.map((w) => (
                                        <option key={w.id} value={w.id}>
                                            {w.display_name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div className="space-y-1.5">
                                <Label htmlFor="zone_id">Zone</Label>
                                <select
                                    id="zone_id"
                                    className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm"
                                    value={form.data.zone_id}
                                    onChange={(e) =>
                                        form.setData('zone_id', e.target.value)
                                    }
                                >
                                    <option value="">No zone</option>
                                    {zones.map((z) => (
                                        <option key={z.id} value={z.id}>
                                            {z.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <AppDatePicker
                                id="shift_date"
                                label="Date"
                                value={form.data.shift_date}
                                onChange={(val) =>
                                    form.setData('shift_date', val)
                                }
                                error={form.errors.shift_date}
                                required
                            />
                            <AppDatePicker
                                id="scheduled_start_at"
                                label="Start"
                                withTime
                                value={form.data.scheduled_start_at}
                                onChange={(val) =>
                                    form.setData('scheduled_start_at', val)
                                }
                                error={form.errors.scheduled_start_at}
                                required
                            />
                            <AppDatePicker
                                id="scheduled_end_at"
                                label="End"
                                withTime
                                value={form.data.scheduled_end_at}
                                onChange={(val) =>
                                    form.setData('scheduled_end_at', val)
                                }
                                error={form.errors.scheduled_end_at}
                                required
                            />
                            <div className="sm:col-span-5">
                                <AppButton
                                    type="submit"
                                    disabled={form.processing}
                                >
                                    Schedule Shift
                                </AppButton>
                            </div>
                        </form>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Shift Roster</CardTitle>
                    </CardHeader>
                    <CardContent className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="border-b border-border text-xs text-muted-foreground uppercase">
                                <tr>
                                    <th className="py-2 pr-4">Date</th>
                                    <th className="py-2 pr-4">Worker</th>
                                    <th className="py-2 pr-4">Zone</th>
                                    <th className="py-2 pr-4">Eligible Mins</th>
                                    <th className="py-2 pr-4">Status</th>
                                    <th className="py-2 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                {shifts.data.map((shift) => (
                                    <tr key={shift.id}>
                                        <td className="py-2.5 pr-4 tabular-nums">
                                            {shift.shift_date}
                                        </td>
                                        <td className="py-2.5 pr-4 font-medium">
                                            {shift.worker_name} (
                                            {shift.worker_code ?? '—'})
                                        </td>
                                        <td className="py-2.5 pr-4">
                                            {shift.zone_name ?? '—'}
                                        </td>
                                        <td className="py-2.5 pr-4 tabular-nums">
                                            {shift.eligible_minutes} min
                                        </td>
                                        <td className="py-2.5 pr-4">
                                            <StatusBadge
                                                status={shift.status}
                                            />
                                        </td>
                                        <td className="py-2.5 text-right">
                                            <div className="inline-flex items-center justify-end gap-2">
                                                <select
                                                    aria-label="Change shift status"
                                                    value={shift.status}
                                                    onChange={(e) =>
                                                        router.put(
                                                            `/admin/shifts/${shift.id}`,
                                                            {
                                                                status: e.target
                                                                    .value,
                                                            },
                                                            {
                                                                preserveScroll: true,
                                                            },
                                                        )
                                                    }
                                                    className="h-8 rounded-md border border-input bg-background px-2 text-xs"
                                                >
                                                    {statuses.map((status) => (
                                                        <option
                                                            key={status}
                                                            value={status}
                                                        >
                                                            {status}
                                                        </option>
                                                    ))}
                                                </select>
                                                {(shift.status ===
                                                    'checked_out' ||
                                                    shift.status ===
                                                        'checked_in') && (
                                                    <>
                                                        <AppButton
                                                            size="sm"
                                                            onClick={() =>
                                                                router.post(
                                                                    approve.url(
                                                                        shift.id,
                                                                    ),
                                                                    {},
                                                                    {
                                                                        preserveScroll: true,
                                                                    },
                                                                )
                                                            }
                                                        >
                                                            Approve
                                                        </AppButton>
                                                        <AppButton
                                                            size="sm"
                                                            variant="outline"
                                                            onClick={() =>
                                                                router.post(
                                                                    reject.url(
                                                                        shift.id,
                                                                    ),
                                                                    {
                                                                        rejection_reason:
                                                                            'Attendance exception rejected',
                                                                    },
                                                                    {
                                                                        preserveScroll: true,
                                                                    },
                                                                )
                                                            }
                                                        >
                                                            Reject
                                                        </AppButton>
                                                    </>
                                                )}
                                                <AppButton
                                                    size="sm"
                                                    variant="destructive"
                                                    onClick={() => {
                                                        if (
                                                            confirm(
                                                                'Delete this shift?',
                                                            )
                                                        ) {
                                                            router.delete(
                                                                `/admin/shifts/${shift.id}`,
                                                                {
                                                                    preserveScroll: true,
                                                                },
                                                            );
                                                        }
                                                    }}
                                                >
                                                    Delete
                                                </AppButton>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        <div className="mt-4">
                            <DataTablePagination paginated={shifts} />
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Worker Leave Requests</CardTitle>
                    </CardHeader>
                    <CardContent className="overflow-x-auto">
                        {leaves.length === 0 ? (
                            <p className="py-4 text-sm text-muted-foreground">
                                No leave requests yet.
                            </p>
                        ) : (
                            <table className="w-full text-left text-sm">
                                <thead className="border-b border-border text-xs text-muted-foreground uppercase">
                                    <tr>
                                        <th className="py-2 pr-4">Worker</th>
                                        <th className="py-2 pr-4">Date</th>
                                        <th className="py-2 pr-4">Reason</th>
                                        <th className="py-2 pr-4">Status</th>
                                        <th className="py-2 text-right">
                                            Actions
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-border">
                                    {leaves.map((leave) => (
                                        <tr key={leave.id}>
                                            <td className="py-2.5 pr-4 font-medium">
                                                {leave.worker_name} (
                                                {leave.worker_code ?? '—'})
                                            </td>
                                            <td className="py-2.5 pr-4 tabular-nums">
                                                {leave.leave_date}
                                            </td>
                                            <td className="py-2.5 pr-4 text-muted-foreground">
                                                {leave.reason ?? '—'}
                                            </td>
                                            <td className="py-2.5 pr-4">
                                                <StatusBadge
                                                    status={leave.status}
                                                />
                                            </td>
                                            <td className="py-2.5 text-right">
                                                <div className="inline-flex gap-2">
                                                    <AppButton
                                                        size="sm"
                                                        onClick={() =>
                                                            router.post(
                                                                `/admin/shifts/leaves/${leave.id}/approve`,
                                                                {},
                                                                {
                                                                    preserveScroll: true,
                                                                },
                                                            )
                                                        }
                                                    >
                                                        Approve
                                                    </AppButton>
                                                    <AppButton
                                                        size="sm"
                                                        variant="outline"
                                                        onClick={() =>
                                                            router.post(
                                                                `/admin/shifts/leaves/${leave.id}/reject`,
                                                                {},
                                                                {
                                                                    preserveScroll: true,
                                                                },
                                                            )
                                                        }
                                                    >
                                                        Reject
                                                    </AppButton>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </CardContent>
                </Card>
            </div>
        </>
    );
}
