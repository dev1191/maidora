import { Head, router } from '@inertiajs/react';
import { useMemo, useState } from 'react';
import { AppDataTable } from '@/components/app-datatable';
import type { PaginatedResponse } from '@/components/tables/data-table-pagination';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { dashboard, index } from '@/routes/admin';
import { bookings as customerBookingsRoute } from '@/routes/admin/customers';
import {
    getCustomerBookingColumns,
    type CustomerBookingRow,
} from './partials/customer-booking-columns';
import type { CustomerRow } from '../partials/types';

export default function CustomerBookingsIndex({
    customer,
    bookings,
    filters,
}: {
    customer: CustomerRow;
    bookings: PaginatedResponse<CustomerBookingRow>;
    filters: { search: string; status: string; booking_type: string };
}) {
    const [search, setSearch] = useState(filters.search);
    const [status, setStatus] = useState(filters.status);
    const [bookingType, setBookingType] = useState(filters.booking_type);
    const [tableLoading, setTableLoading] = useState(false);

    function applyFilters(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setTableLoading(true);
        router.get(
            customerBookingsRoute(customer.id).url,
            { search, status, booking_type: bookingType },
            {
                preserveState: true,
                replace: true,
                onSuccess: () => setTableLoading(false),
                onError: () => setTableLoading(false),
            },
        );
    }

    const columns = useMemo(() => getCustomerBookingColumns(), []);

    return (
        <>
            <Head title={`Bookings - ${customer.display_name}`} />

            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            {customer.display_name}'s Bookings
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Bookings for {customer.email ?? 'No email'}
                        </p>
                    </div>
                    <Button variant="outline" asChild>
                        <a href="/admin/bookings/export">Export Excel</a>
                    </Button>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Booking History</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <AppDataTable
                            columns={columns}
                            data={bookings.data}
                            paginated={bookings}
                            showColumnToggle
                            emptyMessage="No bookings found."
                            loading={tableLoading}
                            toolbar={
                                <form
                                    onSubmit={applyFilters}
                                    className="flex flex-wrap items-center gap-2"
                                >
                                    <Input
                                        placeholder="Search booking #..."
                                        value={search}
                                        onChange={(e) =>
                                            setSearch(e.target.value)
                                        }
                                        className="h-9 w-64"
                                    />
                                    <Select
                                        value={status || '__all'}
                                        onValueChange={(value) =>
                                            setStatus(
                                                value === '__all' ? '' : value,
                                            )
                                        }
                                    >
                                        <SelectTrigger className="h-9 w-48">
                                            <SelectValue placeholder="All statuses" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="__all">
                                                All statuses
                                            </SelectItem>
                                            <SelectItem value="pending">
                                                Pending
                                            </SelectItem>
                                            <SelectItem value="confirmed">
                                                Confirmed
                                            </SelectItem>
                                            <SelectItem value="assigned">
                                                Assigned
                                            </SelectItem>
                                            <SelectItem value="in_progress">
                                                In Progress
                                            </SelectItem>
                                            <SelectItem value="completed">
                                                Completed
                                            </SelectItem>
                                            <SelectItem value="cancelled">
                                                Cancelled
                                            </SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <Select
                                        value={bookingType || '__all'}
                                        onValueChange={(value) =>
                                            setBookingType(
                                                value === '__all' ? '' : value,
                                            )
                                        }
                                    >
                                        <SelectTrigger className="h-9 w-40">
                                            <SelectValue placeholder="All types" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="__all">
                                                All types
                                            </SelectItem>
                                            <SelectItem value="instant">
                                                Instant
                                            </SelectItem>
                                            <SelectItem value="scheduled">
                                                Scheduled
                                            </SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <Button
                                        type="submit"
                                        size="sm"
                                        variant="secondary"
                                    >
                                        Filter
                                    </Button>
                                </form>
                            }
                        />
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

CustomerBookingsIndex.layout = (props: { customer?: CustomerRow | null }) => {
    const customer = props.customer;
    return {
        breadcrumbs: [
            { title: 'Dashboard', href: dashboard() },
            { title: 'Customers', href: index() },
            { title: `Bookings - ${customer?.display_name ?? 'Customer'}` },
        ],
    };
};
