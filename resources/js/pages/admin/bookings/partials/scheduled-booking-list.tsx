import { Link, router } from '@inertiajs/react';
import { Search } from 'lucide-react';
import { useMemo, useState } from 'react';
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
                header: 'Booking #',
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
                header: 'Customer',
                cell: ({ row }) => (
                    <div>
                        <p className="font-medium text-foreground">
                            {row.original.customer_name ?? 'Guest'}
                        </p>
                        <p className="text-xs text-muted-foreground">
                            {row.original.customer_phone ?? '—'}
                        </p>
                    </div>
                ),
            },
            {
                accessorKey: 'zone',
                header: 'Zone',
                cell: ({ row }) => (
                    <span className="text-sm text-muted-foreground">
                        {row.original.zone ?? '—'}
                    </span>
                ),
            },
            {
                accessorKey: 'scheduled_for',
                header: 'Scheduled for',
                cell: ({ row }) => (
                    <span className="text-sm tabular-nums">
                        {row.original.scheduled_for ?? '—'}
                    </span>
                ),
            },
            {
                accessorKey: 'duration_minutes',
                header: 'Duration',
                cell: ({ row }) => (
                    <span className="text-sm tabular-nums">
                        {row.original.duration_minutes} min
                    </span>
                ),
            },
            {
                accessorKey: 'status',
                header: 'Status',
                cell: ({ row }) => <StatusBadge status={row.original.status} />,
            },
            {
                accessorKey: 'total_amount',
                header: 'Amount',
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
                header: () => <div className="text-right">Action</div>,
                cell: ({ row }) => (
                    <div className="text-right">
                        <AppButton variant="outline" size="sm" asChild>
                            <Link href={show(row.original.id)}>View</Link>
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
                <CardTitle className="text-base">Scheduled bookings</CardTitle>
            </CardHeader>
            <CardContent>
                <AppDataTable
                    columns={columns}
                    data={bookings.data}
                    paginated={bookings}
                    emptyMessage="No scheduled bookings found."
                    toolbar={
                        <form
                            onSubmit={applyFilters}
                            className="flex flex-wrap items-center gap-2.5"
                        >
                            <div className="relative w-full min-w-[240px] sm:w-80">
                                <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                                <AppInput
                                    placeholder="Search booking # or customer..."
                                    className="pl-9"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                />
                            </div>
                            <AppSelect
                                containerClassName="w-full sm:w-52"
                                placeholder="All zones"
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
                                Filter
                            </AppButton>
                        </form>
                    }
                />
            </CardContent>
        </Card>
    );
}
