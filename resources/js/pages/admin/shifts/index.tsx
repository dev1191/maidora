import { Head, router, useForm } from '@inertiajs/react';
import { useMemo, useState } from 'react';
import { AppButton } from '@/components/app-button';
import { AppDataTable } from '@/components/app-datatable';
import { AppDatePicker } from '@/components/app-date-picker';
import { AppSelect } from '@/components/app-select';
import type { PaginatedResponse } from '@/components/tables/data-table-pagination';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { index, store } from '@/routes/admin/shifts';
import { createShiftColumns, type ShiftRow } from './partials/shift-columns';

export default function AdminShiftsIndex({
    shifts,
    filters,
    statuses,
    workers,
    zones,
}: {
    shifts: PaginatedResponse<ShiftRow>;
    filters: {
        search: string;
        status: string;
        zone_id: string;
        date_from: string;
        date_to: string;
    };
    statuses: string[];
    workers: { id: number; display_name: string; worker_code: string }[];
    zones: { id: number; name: string }[];
}) {
    const [search, setSearch] = useState(filters.search);
    const [status, setStatus] = useState(filters.status);
    const [zoneId, setZoneId] = useState(filters.zone_id);
    const [dateFrom, setDateFrom] = useState(filters.date_from);
    const [dateTo, setDateTo] = useState(filters.date_to);
    const hasFilters =
        search !== '' ||
        status !== '' ||
        zoneId !== '' ||
        dateFrom !== '' ||
        dateTo !== '';

    function applyFilters(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const params = new URLSearchParams(filterParams());
        router.get(
            params.size ? `${index().url}?${params}` : index().url,
            {},
            { preserveState: true, replace: true },
        );
    }

    function filterParams(): [string, string][] {
        const entries: [string, string][] = [];
        if (search !== '') entries.push(['filter[search]', search]);
        if (status !== '') entries.push(['filter[status]', status]);
        if (zoneId !== '') entries.push(['filter[zone_id]', zoneId]);
        if (dateFrom !== '') entries.push(['filter[date_from]', dateFrom]);
        if (dateTo !== '') entries.push(['filter[date_to]', dateTo]);
        return entries;
    }

    function resetFilters() {
        setSearch('');
        setStatus('');
        setZoneId('');
        setDateFrom('');
        setDateTo('');
        router.get(index().url, {}, { preserveState: true, replace: true });
    }
    const form = useForm({
        worker_profile_id: workers[0]?.id ? String(workers[0].id) : '',
        zone_id: zones[0]?.id ? String(zones[0].id) : '',
        shift_date: new Date().toISOString().slice(0, 10),
        scheduled_start_at: `${new Date().toISOString().slice(0, 10)}T09:00`,
        scheduled_end_at: `${new Date().toISOString().slice(0, 10)}T17:00`,
    });

    const columns = useMemo(
        () => createShiftColumns({ statuses }),
        [statuses],
    );

    return (
        <>
            <Head title="Worker Shifts" />

            <div className="max-w-8xl mx-auto flex w-full flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="space-y-1 border-b border-border pb-5">
                    <h1 className="text-2xl font-semibold tracking-tight">
                        Worker Shifts & Attendance
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Schedule shifts, review check-in/check-out attendance,
                        and trigger shift earning calculations.
                    </p>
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
                    <CardContent>
                        <AppDataTable
                            columns={columns}
                            data={shifts.data}
                            paginated={shifts}
                            emptyMessage="No shifts found."
                            showColumnToggle
                            toolbar={
                                <form
                                    onSubmit={applyFilters}
                                    className="flex flex-wrap items-center gap-2"
                                >
                                    <Input
                                        placeholder="Search name, code, or zone..."
                                        value={search}
                                        onChange={(e) =>
                                            setSearch(e.target.value)
                                        }
                                        className="w-56"
                                    />
                                    <AppSelect
                                        containerClassName="w-44"
                                        value={status || 'all'}
                                        onValueChange={(value) =>
                                            setStatus(
                                                value === 'all' ? '' : value,
                                            )
                                        }
                                        placeholder="All statuses"
                                        options={[
                                            {
                                                value: 'all',
                                                label: 'All statuses',
                                            },
                                            ...statuses.map((s) => ({
                                                value: s,
                                                label: s,
                                            })),
                                        ]}
                                    />
                                    <AppSelect
                                        containerClassName="w-40"
                                        value={zoneId || 'all'}
                                        onValueChange={(value) =>
                                            setZoneId(
                                                value === 'all' ? '' : value,
                                            )
                                        }
                                        placeholder="All zones"
                                        options={[
                                            {
                                                value: 'all',
                                                label: 'All zones',
                                            },
                                            ...zones.map((z) => ({
                                                value: String(z.id),
                                                label: z.name,
                                            })),
                                        ]}
                                    />
                                    <AppDatePicker
                                        placeholder="From date"
                                        clearable
                                        value={dateFrom}
                                        onChange={setDateFrom}
                                        containerClassName="w-40"
                                    />
                                    <AppDatePicker
                                        placeholder="To date"
                                        clearable
                                        value={dateTo}
                                        onChange={setDateTo}
                                        containerClassName="w-40"
                                    />
                                    <Button
                                        type="submit"
                                        size="sm"
                                        variant="secondary"
                                    >
                                        Filter
                                    </Button>
                                    {hasFilters && (
                                        <Button
                                            type="button"
                                            size="sm"
                                            variant="ghost"
                                            onClick={resetFilters}
                                        >
                                            Reset
                                        </Button>
                                    )}
                                </form>
                            }
                        />
                    </CardContent>
                </Card>

            </div>
        </>
    );
}
