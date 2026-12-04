import { Head, Link, router } from '@inertiajs/react';
import { type ColumnDef } from '@tanstack/react-table';
import { useMemo, useState } from 'react';
import { StatusBadge } from '@/components/admin/status-badge';
import { AppButton } from '@/components/app-button';
import {
    AppDataTable,
    AppDataTableFeatures,
} from '@/components/app-datatable';
import { AppInput } from '@/components/app-input';
import { AppSelect } from '@/components/app-select';
import { type PaginatedResponse } from '@/components/tables/data-table-pagination';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { index, show } from '@/routes/admin/bookings';

type BookingRow = {
    id: number;
    booking_number: string;
    customer_name: string;
    customer_phone: string | null;
    zone_name: string | null;
    booking_type: string;
    status: string;
    payment_status: string;
    total_amount: number;
    currency: string;
    scheduled_start_at: string | null;
    created_at: string | null;
};

type Props = {
    bookings: PaginatedResponse<BookingRow>;
    zones: Array<{ id: number; name: string }>;
    filters: {
        search: string;
        status: string;
        booking_type: string;
        zone_id: string;
    };
};

export default function BookingsIndex({ bookings, zones, filters }: Props) {
    const [search, setSearch] = useState(filters.search);
    const [status, setStatus] = useState(filters.status);
    const [bookingType, setBookingType] = useState(filters.booking_type);
    const [zoneId, setZoneId] = useState(filters.zone_id);

    function applyFilters(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        router.get(
            index().url,
            { search, status, booking_type: bookingType, zone_id: zoneId },
            { preserveState: true, replace: true },
        );
    }

    const columns = useMemo<ColumnDef<AppDataTableFeatures, BookingRow>[]>(
        () => [
            {
                accessorKey: 'booking_number',
                header: 'Booking #',
                cell: ({ row }) => (
                    <Link
                        href={show(row.original.id)}
                        className="font-medium text-primary hover:underline"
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
                        <div className="font-medium">
                            {row.original.customer_name}
                        </div>
                        {row.original.customer_phone && (
                            <div className="text-xs text-muted-foreground">
                                {row.original.customer_phone}
                            </div>
                        )}
                    </div>
                ),
            },
            {
                accessorKey: 'zone_name',
                header: 'Zone',
                cell: ({ row }) => row.original.zone_name ?? '—',
            },
            {
                accessorKey: 'booking_type',
                header: 'Type',
                cell: ({ row }) => (
                    <Badge variant="outline" className="capitalize">
                        {row.original.booking_type.replace('_', ' ')}
                    </Badge>
                ),
            },
            {
                accessorKey: 'status',
                header: 'Status',
                cell: ({ row }) => (
                    <StatusBadge status={row.original.status} />
                ),
            },
            {
                accessorKey: 'payment_status',
                header: 'Payment',
                cell: ({ row }) => (
                    <StatusBadge status={row.original.payment_status} />
                ),
            },
            {
                accessorKey: 'total_amount',
                header: 'Total',
                cell: ({ row }) => (
                    <span className="font-medium tabular-nums">
                        {row.original.currency}{' '}
                        {row.original.total_amount.toFixed(2)}
                    </span>
                ),
            },
            {
                id: 'actions',
                header: '',
                cell: ({ row }) => (
                    <div className="text-right">
                        <AppButton asChild size="sm" variant="outline">
                            <Link href={show(row.original.id)}>View</Link>
                        </AppButton>
                    </div>
                ),
            },
        ],
        [],
    );

    return (
        <>
            <Head title="Bookings" />

            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">
                        Bookings
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Monitor instant and scheduled bookings across service
                        zones.
                    </p>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Booking Queue</CardTitle>
                        <form
                            onSubmit={applyFilters}
                            className="mt-2 flex flex-wrap items-end gap-2"
                        >
                            <div className="w-60">
                                <AppInput
                                    placeholder="Booking # or customer..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                />
                            </div>
                            <div className="w-44">
                                <AppSelect
                                    value={status}
                                    onValueChange={setStatus}
                                    options={[
                                        { value: '', label: 'All statuses' },
                                        { value: 'pending', label: 'Pending' },
                                        {
                                            value: 'searching',
                                            label: 'Searching',
                                        },
                                        {
                                            value: 'assigned',
                                            label: 'Assigned',
                                        },
                                        {
                                            value: 'accepted',
                                            label: 'Accepted',
                                        },
                                        {
                                            value: 'in_progress',
                                            label: 'In Progress',
                                        },
                                        {
                                            value: 'completed',
                                            label: 'Completed',
                                        },
                                        {
                                            value: 'cancelled',
                                            label: 'Cancelled',
                                        },
                                    ]}
                                />
                            </div>
                            <div className="w-40">
                                <AppSelect
                                    value={bookingType}
                                    onValueChange={setBookingType}
                                    options={[
                                        { value: '', label: 'All types' },
                                        {
                                            value: 'instant',
                                            label: 'Instant',
                                        },
                                        {
                                            value: 'scheduled',
                                            label: 'Scheduled',
                                        },
                                    ]}
                                />
                            </div>
                            <div className="w-44">
                                <AppSelect
                                    value={zoneId}
                                    onValueChange={setZoneId}
                                    options={[
                                        { value: '', label: 'All zones' },
                                        ...zones.map((z) => ({
                                            value: String(z.id),
                                            label: z.name,
                                        })),
                                    ]}
                                />
                            </div>
                            <AppButton type="submit" size="sm">
                                Filter
                            </AppButton>
                        </form>
                    </CardHeader>
                    <CardContent>
                        <AppDataTable
                            columns={columns}
                            data={bookings.data}
                            paginated={bookings}
                        />
                    </CardContent>
                </Card>
            </div>
        </>
    );
}
