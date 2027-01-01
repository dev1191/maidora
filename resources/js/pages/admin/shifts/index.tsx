import { Head, router } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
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
import { createShiftColumns, type ShiftRow } from './partials/shift-columns';
import { ShiftStats, type ShiftStatsData } from './partials/shift-stats';

export default function AdminShiftsIndex({
    shifts,
    stats,
    filters,
    statuses,
    zones,
}: {
    shifts: PaginatedResponse<ShiftRow>;
    stats: ShiftStatsData;
    filters: {
        search: string;
        status: string;
        zone_id: string;
        date_from: string;
        date_to: string;
    };
    statuses: string[];
    zones: { id: number; name: string }[];
}) {
    const { t } = useTranslation('admin');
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
                .filter((s) => ['checked_out', 'checked_in'].includes(s.status))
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
        setTableLoading(true);
        router.get(
            index().url,
            {
                'filter[search]': search.trim() || undefined,
                'filter[status]': value || undefined,
                'filter[zone_id]': zoneId || undefined,
                'filter[date_from]': dateFrom || undefined,
                'filter[date_to]': dateTo || undefined,
            },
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
        setTableLoading(true);
        router.get(
            index().url,
            {
                'filter[search]': search.trim() || undefined,
                'filter[status]': status || undefined,
                'filter[zone_id]': zoneId || undefined,
                'filter[date_from]': dateFrom || undefined,
                'filter[date_to]': dateTo || undefined,
            },
            {
                preserveState: true,
                replace: true,
                onSuccess: () => setTableLoading(false),
                onError: () => setTableLoading(false),
            },
        );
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

    const columns = useMemo(
        () => createShiftColumns({ statuses, t }),
        [statuses, t],
    );

    return (
        <>
            <Head title={t('shifts.title')} />

            <div className="max-w-8xl mx-auto flex w-full flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="space-y-1 border-b border-border pb-5">
                    <h1 className="text-2xl font-semibold tracking-tight">
                        {t('shifts.heading')}
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        {t('shifts.subtitle')}
                    </p>
                </div>

                <ShiftStats stats={stats} />

                <div className="flex flex-wrap items-center justify-between gap-3">
                    <Tabs
                        value={status || 'all'}
                        onValueChange={handleTabChange}
                    >
                        <TabsList className="flex h-auto flex-wrap justify-start">
                            <TabsTrigger value="all">
                                {t('shifts.tabs.all')}
                            </TabsTrigger>
                            <TabsTrigger value="checked_out">
                                {t('shifts.tabs.checked_out')}
                            </TabsTrigger>
                            <TabsTrigger value="checked_in">
                                {t('shifts.tabs.checked_in')}
                            </TabsTrigger>
                            <TabsTrigger value="approved">
                                {t('shifts.tabs.approved')}
                            </TabsTrigger>
                            <TabsTrigger value="rejected">
                                {t('shifts.tabs.rejected')}
                            </TabsTrigger>
                        </TabsList>
                    </Tabs>

                    {reviewableShiftIds.length > 0 && (
                        <AppButton
                            type="button"
                            size="sm"
                            onClick={() => setBulkConfirmOpen(true)}
                        >
                            <CheckCheck className="mr-1.5 size-4" />
                            {t('shifts.bulk_approve', {
                                count: reviewableShiftIds.length,
                            })}
                        </AppButton>
                    )}
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>{t('shifts.roster')}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <AppDataTable
                            columns={columns}
                            data={shifts.data}
                            paginated={shifts}
                            emptyMessage={t('shifts.empty')}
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
                                            placeholder={t(
                                                'shifts.search_placeholder',
                                            )}
                                            value={search}
                                            onChange={(e) =>
                                                setSearch(e.target.value)
                                            }
                                            className="h-10 rounded-[10px] pl-9"
                                        />
                                    </div>

                                    <AppSelect
                                        containerClassName="w-40"
                                        value={zoneId || 'all'}
                                        onValueChange={(value) =>
                                            setZoneId(
                                                value === 'all' ? '' : value,
                                            )
                                        }
                                        placeholder={t('shifts.zone_all')}
                                        options={[
                                            {
                                                value: 'all',
                                                label: t('shifts.zone_all'),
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
                                        placeholder={t('shifts.date_range')}
                                        clearable
                                        containerClassName="w-60"
                                    />
                                    <Button
                                        type="submit"
                                        size="sm"
                                        variant="secondary"
                                    >
                                        {t('shifts.btn_filter')}
                                    </Button>
                                    {hasFilters && (
                                        <Button
                                            type="button"
                                            size="sm"
                                            variant="ghost"
                                            onClick={resetFilters}
                                        >
                                            {t('shifts.btn_reset')}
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
                title={t('shifts.dialog.title', {
                    count: reviewableShiftIds.length,
                })}
                description={t('shifts.dialog.description')}
                confirmText={t('shifts.dialog.confirm')}
                loading={bulkApproving}
                onConfirm={handleBulkApprove}
            />
        </>
    );
}
