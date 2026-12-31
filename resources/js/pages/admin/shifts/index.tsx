import { Head, router } from '@inertiajs/react';
import { Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { AppDataTable } from '@/components/app-datatable';
import { AppDateRangePicker } from '@/components/app-date-range';
import { AppSelect } from '@/components/app-select';
import type { PaginatedResponse } from '@/components/tables/data-table-pagination';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { index } from '@/routes/admin/shifts';
import { ScheduleShiftForm } from './partials/schedule-shift-form';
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
    const [tableLoading, setTableLoading] = useState(false);
    const hasFilters =
        search !== '' ||
        status !== '' ||
        zoneId !== '' ||
        dateFrom !== '' ||
        dateTo !== '';

    function applyFilters(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const params = new URLSearchParams(filterParams());
        setTableLoading(true);
        router.get(
            params.size ? `${index().url}?${params}` : index().url,
            {},
            {
                preserveState: true,
                replace: true,
                onSuccess: () => setTableLoading(false),
                onError: () => setTableLoading(false),
            },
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
        setTableLoading(true);
        router.get(index().url, {}, { preserveState: true, replace: true });
    }

    const columns = useMemo(() => createShiftColumns({ statuses }), [statuses]);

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

                <ScheduleShiftForm workers={workers} zones={zones} />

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
                            loading={tableLoading}
                            toolbar={
                                <form
                                    onSubmit={applyFilters}
                                    className="flex flex-wrap items-center gap-2"
                                >
                                    <div className="relative w-56">
                                        <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                                        <Input
                                            placeholder="Search name, code, or zone..."
                                            value={search}
                                            onChange={(e) =>
                                                setSearch(e.target.value)
                                            }
                                            className="h-10 rounded-[10px] pl-9"
                                        />
                                    </div>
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
                                    <AppDateRangePicker
                                        value={{ from: dateFrom, to: dateTo }}
                                        onChange={({ from, to }) => {
                                            setDateFrom(from);
                                            setDateTo(to);
                                        }}
                                        placeholder="Date range"
                                        clearable
                                        containerClassName="w-60"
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
