import { Link } from '@inertiajs/react';
import { AppButton } from '@/components/app-button';
import { StatusBadge } from '@/components/admin/status-badge';
import {
    DataTablePagination,
    type PaginatedResponse,
} from '@/components/tables/data-table-pagination';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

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
}: {
    bookings: PaginatedResponse<ScheduledBookingRow>;
}) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Scheduled bookings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                {bookings.data.length === 0 ? (
                    <p className="py-8 text-center text-sm text-muted-foreground">
                        No scheduled bookings found.
                    </p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead>
                                <tr className="border-b text-muted-foreground">
                                    <th className="py-2 pr-4 font-medium">
                                        Booking #
                                    </th>
                                    <th className="py-2 pr-4 font-medium">
                                        Customer
                                    </th>
                                    <th className="py-2 pr-4 font-medium">
                                        Zone
                                    </th>
                                    <th className="py-2 pr-4 font-medium">
                                        Scheduled for
                                    </th>
                                    <th className="py-2 pr-4 font-medium">
                                        Duration
                                    </th>
                                    <th className="py-2 pr-4 font-medium">
                                        Status
                                    </th>
                                    <th className="py-2 pr-4 font-medium">
                                        Amount
                                    </th>
                                    <th className="py-2 text-right font-medium">
                                        Action
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {bookings.data.map((booking) => (
                                    <tr
                                        key={booking.id}
                                        className="border-b last:border-0"
                                    >
                                        <td className="py-3 pr-4 font-medium">
                                            {booking.booking_number}
                                        </td>
                                        <td className="py-3 pr-4">
                                            <div>
                                                {booking.customer_name ??
                                                    'Guest'}
                                            </div>
                                            <div className="text-xs text-muted-foreground">
                                                {booking.customer_phone ?? '—'}
                                            </div>
                                        </td>
                                        <td className="py-3 pr-4">
                                            {booking.zone ?? '—'}
                                        </td>
                                        <td className="py-3 pr-4">
                                            {booking.scheduled_for ?? '—'}
                                        </td>
                                        <td className="py-3 pr-4">
                                            {booking.duration_minutes} min
                                        </td>
                                        <td className="py-3 pr-4">
                                            <StatusBadge
                                                status={booking.status}
                                            />
                                        </td>
                                        <td className="py-3 pr-4">
                                            ₹{booking.total_amount.toFixed(2)}
                                        </td>
                                        <td className="py-3 text-right">
                                            <AppButton
                                                variant="outline"
                                                size="sm"
                                                asChild
                                            >
                                                <Link
                                                    href={`/admin/bookings/${booking.id}`}
                                                >
                                                    View
                                                </Link>
                                            </AppButton>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                <DataTablePagination paginated={bookings} />
            </CardContent>
        </Card>
    );
}
