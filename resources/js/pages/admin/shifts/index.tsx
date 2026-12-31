import { Head, router } from '@inertiajs/react';
import { CheckCheck, Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { AppAlertDialog } from '@/components/app-alert-dialog';
import { AppButton } from '@/components/app-button';
import { AppDataTable } from '@/components/app-datatable';
import { AppDateRangePicker } from '@/components/app-date-range';
import { AppSelect } from '@/components/app-select';
import type { PaginatedResponse } from '@/components/tables/data-table-pagination';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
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
    const [bulkConfirmOpen, setBulkConfirmOpen] = useState(false);
    const [bulkApproving, setBulkApproving] = useState(false);

    useEffect(() => {
        setStatus(filters.status);
    }, [filters.status]);

    const reviewableShiftIds = useMemo(
        () =>
            shifts.data
                .filter((s) =>
                    ['checked_out', 'checked_in'].includes(s.status),
                )
                .map((s) => s.id),
        [shifts.data],
    );

    function handleBulkApprove() {
        if (reviewableShiftIds.length === 0) {
            return;
        }
        setBulkApproving(true);
        router.post(
            '/admin/shifts/bulk-approve',
            { shift_ids: reviewableShiftIds },
            {
                preserveScroll: true,
                onSuccess: () => setBulkConfirmOpen(false),
                onFinish: () => setBulkApproving(false),
            },
        );
    }

    function handleTabChange(nextStatus: string) {
        const value = nextStatus === 'all' ? '' : nextStatus;
        setStatus(value);
        const params = new URLSearchParams();
        if (search !== '') params.set('filter[search]', search);
        if (value !== '') params.set('filter[status]', value);
        if (zoneId !== '') params.set('filter[zone_id]', zoneId);
        if (dateFrom !== '') params.set('filter[date_from]', dateFrom);
        if (dateTo !== '') params.set('filter[date_to]', dateTo);
        setTableLoading(true);
        router.get(
            params.size ? `${index().url}?${params}` : index().url,
            {},
            {
                preserveState: true,
                replace: true,
                onFinish: () => setTableLoading(false),
            },
        );
    }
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

                <div className="flex flex-wrap items-center justify-between gap-3">
                    <Tabs
                        value={status || 'all'}
                        onValueChange={handleTabChange}
                    >
                        <TabsList className="flex h-auto flex-wrap justify-start">
                            <TabsTrigger value="all">All</TabsTrigger>
                            <TabsTrigger value="checked_out">
                                Needs Review
                            </TabsTrigger>
                            <TabsTrigger value="checked_in">
                                Checked In
                            </TabsTrigger>
                            <TabsTrigger value="approved">Approved</TabsTrigger>
                            <TabsTrigger value="rejected">Rejected</TabsTrigger>
                        </TabsList>
                    </Tabs>

                    {reviewableShiftIds.length > 0 && (
                        <AppButton
                            type="button"
                            size="sm"
                            onClick={() => setBulkConfirmOpen(true)}
                        >
                            <CheckCheck className="mr-1.5 size-4" />
                            Bulk Approve ({reviewableShiftIds.length})
                        </AppButton>
                    )}
                </div>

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

            <AppAlertDialog
                open={bulkConfirmOpen}
                onOpenChange={setBulkConfirmOpen}
                title={`Bulk approve ${reviewableShiftIds.length} shift(s)?`}
                description="All checked-out / checked-in shifts on this page will be marked approved and shift earnings will be calculated immediately."
                confirmLabel="Approve All"
                loading={bulkApproving}
                onConfirm={handleBulkApprove}
            />
        </>
    );
}
