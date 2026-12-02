import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';
import { StatusBadge } from '@/components/admin/status-badge';
import {
    DataTablePagination,
    type PaginatedResponse,
} from '@/components/tables/data-table-pagination';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { dashboard } from '@/routes/admin';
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
                            className="mt-2 flex flex-wrap gap-2"
                        >
                            <Input
                                placeholder="Booking # or customer..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="max-w-xs"
                            />
                            <select
                                value={status}
                                onChange={(e) => setStatus(e.target.value)}
                                className="h-9 rounded-md border border-input bg-transparent px-3 text-sm"
                            >
                                <option value="">All statuses</option>
                                {[
                                    'pending',
                                    'searching',
                                    'assigned',
                                    'accepted',
                                    'arriving',
                                    'arrived',
                                    'in_progress',
                                    'completed',
                                    'cancelled',
                                    'failed',
                                ].map((st) => (
                                    <option key={st} value={st}>
                                        {st}
                                    </option>
                                ))}
                            </select>
                            <select
                                value={bookingType}
                                onChange={(e) => setBookingType(e.target.value)}
                                className="h-9 rounded-md border border-input bg-transparent px-3 text-sm"
                            >
                                <option value="">All types</option>
                                <option value="instant">instant</option>
                                <option value="scheduled">scheduled</option>
                            </select>
                            <select
                                value={zoneId}
                                onChange={(e) => setZoneId(e.target.value)}
                                className="h-9 rounded-md border border-input bg-transparent px-3 text-sm"
                            >
                                <option value="">All zones</option>
                                {zones.map((z) => (
                                    <option key={z.id} value={String(z.id)}>
                                        {z.name}
                                    </option>
                                ))}
                            </select>
                            <Button type="submit" size="sm" variant="secondary">
                                Filter
                            </Button>
                        </form>
                    </CardHeader>
                    <CardContent className="divide-y">
                        {bookings.data.length === 0 ? (
                            <p className="text-sm text-muted-foreground">
                                No bookings found.
                            </p>
                        ) : (
                            bookings.data.map((booking) => (
                                <div
                                    key={booking.id}
                                    className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm"
                                >
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <span className="font-semibold">
                                                {booking.booking_number}
                                            </span>
                                            <Badge variant="outline">
                                                {booking.booking_type}
                                            </Badge>
                                        </div>
                                        <p className="text-xs text-muted-foreground">
                                            {booking.customer_name} ·{' '}
                                            {booking.zone_name} ·{' '}
                                            {booking.currency}{' '}
                                            {booking.total_amount}
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <StatusBadge status={booking.status} />
                                        <StatusBadge
                                            status={booking.payment_status}
                                        />
                                        <Button
                                            asChild
                                            size="sm"
                                            variant="outline"
                                        >
                                            <Link href={show(booking.id)}>
                                                View
                                            </Link>
                                        </Button>
                                    </div>
                                </div>
                            ))
                        )}
                        <DataTablePagination paginated={bookings} />
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

BookingsIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Bookings', href: index() },
    ],
};
