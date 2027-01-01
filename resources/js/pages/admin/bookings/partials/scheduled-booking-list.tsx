import { Link, router } from '@inertiajs/react';
import { Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { StatusBadge } from '@/components/admin/status-badge';
import { AppButton } from '@/components/app-button';
import {
    AppDataTable,
    type AppDataTableColumnDef,
} from '@/components/app-datatable';
import { AppInput } from '@/components/app-input';
import { AppSelect } from '@/components/app-select';
import type { PaginatedResponse } from '@/components/tables/data-table-pagination';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { show } from '@/routes/admin/bookings';

export type ScheduledBookingRow = {
    id: number;
    booking_number: string;
    customer_name: string | null;
    customer_phone: string | null;
    zone: string | null;
    status: string;
    scheduled_for: string | null;
    duration_minutes: number;
    total_amount: number;
};

export function ScheduledBookingList({
    bookings,
    zones,
    filters,
}: {
    bookings: PaginatedResponse<ScheduledBookingRow>;
    zones: Array<{ id: number; name: string }>;
    filters: {
        search: string;
        status: string;
        zone_id: string;
    };
}) {
    const { t } = useTranslation('admin');
    const [search, setSearch] = useState(filters.search);
    const [zoneId, setZoneId] = useState(filters.zone_id);

    function applyFilters(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        router.get(
            '/admin/bookings/scheduled',
            { search, zone_id: zoneId },
            { preserveState: true, replace: true },
        );
    }

    const columns = useMemo<AppDataTableColumnDef<ScheduledBookingRow>[]>(
        () => [
            {
                accessorKey: 'booking_number',
                header: t('bookings.queue.columns.booking_number'),
                cell: ({ row }) => (
                    <Link
                        href={show(row.original.id)}
                        className="font-medium text-foreground hover:underline"
                    >
                        {row.original.booking_number}
                    </Link>
                ),
            },
            {
                accessorKey: 'customer_name',
                header: t('bookings.queue.columns.customer'),
                cell: ({ row }) => (
                    <div>
                        <p className="font-medium text-foreground">
                            {row.original.customer_name ??
                                t('bookings.scheduled_table.guest')}
                        </p>
                        <p className="text-xs text-muted-foreground">
                            {row.original.customer_phone ?? '—'}
                        </p>
                    </div>
                ),
            },
            {
                accessorKey: 'zone',
                header: t('bookings.queue.columns.zone'),
                cell: ({ row }) => (
                    <span className="text-sm text-muted-foreground">
                        {row.original.zone ?? '—'}
                    </span>
                ),
            },
            {
                accessorKey: 'scheduled_for',
                header: t('bookings.scheduled_table.scheduled_for'),
                cell: ({ row }) => (
                    <span className="text-sm tabular-nums">
                        {row.original.scheduled_for ?? '—'}
                    </span>
                ),
            },
            {
                accessorKey: 'duration_minutes',
                header: t('bookings.scheduled_table.duration'),
                cell: ({ row }) => (
                    <span className="text-sm tabular-nums">
                        {row.original.duration_minutes} {t('bookings.show.min')}
                    </span>
                ),
            },
            {
                accessorKey: 'status',
                header: t('bookings.queue.columns.status'),
                cell: ({ row }) => <StatusBadge status={row.original.status} />,
            },
            {
                accessorKey: 'total_amount',
                header: t('bookings.queue.columns.total'),
                cell: ({ row }) => (
                    <span className="font-medium text-foreground tabular-nums">
                        ₹{row.original.total_amount.toFixed(2)}
                    </span>
                ),
            },
            {
                id: 'actions',
                enableSorting: false,
                enableHiding: false,
                header: () => (
                    <div className="text-right">
                        {t('bookings.queue.columns.actions')}
                    </div>
                ),
                cell: ({ row }) => (
                    <div className="text-right">
                        <AppButton variant="outline" size="sm" asChild>
                            <Link href={show(row.original.id)}>
                                {t('bookings.queue.btn_view')}
                            </Link>
                        </AppButton>
                    </div>
                ),
            },
        ],
        [],
    );

    return (
        <Card>
            <CardHeader>
                <CardTitle className="text-base">
                    {t('bookings.scheduled_table.title')}
                </CardTitle>
            </CardHeader>
            <CardContent>
                <AppDataTable
                    columns={columns}
                    data={bookings.data}
                    paginated={bookings}
                    emptyMessage={t('bookings.scheduled_table.empty')}
                    toolbar={
                        <form
                            onSubmit={applyFilters}
                            className="flex flex-wrap items-center gap-2.5"
                        >
                            <div className="relative w-full min-w-[240px] sm:w-80">
                                <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                                <AppInput
                                    placeholder={t(
                                        'bookings.queue.search_placeholder',
                                    )}
                                    className="pl-9"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                />
                            </div>
                            <AppSelect
                                containerClassName="w-full sm:w-52"
                                placeholder={t('bookings.queue.zone_all')}
                                value={zoneId || 'all'}
                                onValueChange={(v) =>
                                    setZoneId(v === 'all' ? '' : v)
                                }
                                options={[
                                    { value: 'all', label: 'All zones' },
                                    ...zones.map((z) => ({
                                        label: z.name,
                                        value: String(z.id),
                                    })),
                                ]}
                            />
                            <AppButton type="submit" size="sm">
                                {t('bookings.queue.btn_filter')}
                            </AppButton>
                        </form>
                    }
                />
            </CardContent>
        </Card>
    );
}
