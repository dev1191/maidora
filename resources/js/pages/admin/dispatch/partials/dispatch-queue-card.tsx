import { Link } from '@inertiajs/react';
import { useMemo, useState } from 'react';
import { StatusBadge } from '@/components/admin/status-badge';
import { AppButton } from '@/components/app-button';
import { AppInput } from '@/components/app-input';
import {
    DataTablePagination,
    type PaginatedResponse,
} from '@/components/tables/data-table-pagination';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { show as bookingShow } from '@/routes/admin/bookings';
import type { DispatchBooking } from './types';

type Props = {
    bookings: PaginatedResponse<DispatchBooking>;
    onRunAutoDispatch: (booking: DispatchBooking) => void;
    openAssignPanel: (booking: DispatchBooking) => void;
};

export function DispatchQueueCard({
    bookings,
    onRunAutoDispatch,
    openAssignPanel,
}: Props) {
    const [search, setSearch] = useState('');

    const filtered = useMemo(() => {
        const q = search.trim().toLowerCase();
        if (!q) {
            return bookings.data;
        }

        return bookings.data.filter((booking) =>
            [
                booking.booking_number,
                booking.customer_name,
                booking.items_summary ?? '',
                booking.zone_name ?? '',
                booking.assigned_worker?.display_name ?? '',
                booking.assigned_worker?.worker_code ?? '',
            ]
                .join(' ')
                .toLowerCase()
                .includes(q),
        );
    }, [bookings.data, search]);

    return (
        <Card>
            <CardHeader className="space-y-3 pb-3">
                <CardTitle className="text-base">
                    Active dispatch queue
                </CardTitle>
                <AppInput
                    label="Search this page"
                    placeholder="Booking, customer, service or worker..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </CardHeader>
            <CardContent className="divide-y divide-border">
                {bookings.data.length === 0 ? (
                    <p className="text-sm text-muted-foreground">
                        No active or pending bookings match the selected
                        filters.
                    </p>
                ) : filtered.length === 0 ? (
                    <p className="text-sm text-muted-foreground">
                        No bookings on this page match “{search}”.
                    </p>
                ) : (
                    <>
                        {filtered.map((booking) => (
                            <div
                                key={booking.id}
                                className="flex flex-col gap-3 py-3 first:pt-0 sm:flex-row sm:items-center sm:justify-between"
                            >
                                <div className="min-w-0 space-y-1">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <Link
                                            href={bookingShow(booking.id)}
                                            className="font-semibold hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none active:opacity-70"
                                        >
                                            {booking.booking_number}
                                        </Link>
                                        <StatusBadge status={booking.status} />
                                        <Badge variant="outline">
                                            {booking.booking_type}
                                        </Badge>
                                    </div>
                                    <p className="text-sm text-muted-foreground">
                                        {booking.customer_name}
                                        {booking.zone_name
                                            ? `, ${booking.zone_name}`
                                            : ''}
                                        , {booking.items_summary || 'Service'} (
                                        {booking.duration_minutes}m)
                                    </p>
                                    {booking.assigned_worker && (
                                        <p className="text-xs text-muted-foreground">
                                            Worker:{' '}
                                            {
                                                booking.assigned_worker
                                                    .display_name
                                            }{' '}
                                            (
                                            {
                                                booking.assigned_worker
                                                    .worker_code
                                            }
                                            ) — {booking.assignment_status}
                                        </p>
                                    )}
                                </div>

                                <div className="flex shrink-0 flex-wrap items-center gap-2">
                                    {[
                                        'pending',
                                        'searching',
                                        'failed',
                                    ].includes(booking.status) && (
                                        <AppButton
                                            type="button"
                                            size="sm"
                                            variant="outline"
                                            className="active:scale-[0.99] disabled:opacity-50 motion-reduce:transform-none"
                                            onClick={() =>
                                                onRunAutoDispatch(booking)
                                            }
                                        >
                                            {booking.status === 'failed'
                                                ? 'Try again'
                                                : 'Run auto-dispatch'}
                                        </AppButton>
                                    )}
                                    {[
                                        'pending',
                                        'searching',
                                        'assigned',
                                        'failed',
                                    ].includes(booking.status) && (
                                        <AppButton
                                            type="button"
                                            size="sm"
                                            className="active:scale-[0.99] disabled:opacity-50 motion-reduce:transform-none"
                                            onClick={() =>
                                                openAssignPanel(booking)
                                            }
                                        >
                                            Assign worker
                                        </AppButton>
                                    )}
                                </div>
                            </div>
                        ))}
                        {bookings.links.length > 3 && (
                            <div className="pt-2">
                                <DataTablePagination paginated={bookings} />
                            </div>
                        )}
                    </>
                )}
            </CardContent>
        </Card>
    );
}
