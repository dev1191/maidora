import { Head, router } from '@inertiajs/react';
import { useEffect, useMemo, useState } from 'react';
import { AppButton } from '@/components/app-button';
import { AppDataTable } from '@/components/app-datatable';
import { AppInput } from '@/components/app-input';
import { AppSelect } from '@/components/app-select';
import type { PaginatedResponse } from '@/components/tables/data-table-pagination';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { dashboard, index } from '@/routes/admin';
import { bookings as customerBookingsRoute } from '@/routes/admin/customers';
import {
    getCustomerBookingColumns,
    type CustomerBookingRow,
} from './partials/customer-booking-columns';
import type { CustomerRow } from '../partials/types';

const STATUS_TABS = [
    { value: 'all', label: 'All' },
    { value: 'pending', label: 'Pending' },
    { value: 'confirmed', label: 'Confirmed' },
    { value: 'assigned', label: 'Assigned' },
    { value: 'in_progress', label: 'In Progress' },
    { value: 'failed', label: 'Failed' },
    { value: 'completed', label: 'Completed' },
    { value: 'cancelled', label: 'Cancelled' },
];

export default function CustomerBookingsIndex({
    customer,
    bookings,
    filters,
}: {
    customer: CustomerRow;
    bookings: PaginatedResponse<CustomerBookingRow>;
    filters: { search: string; status: string; booking_type: string };
}) {
    const [search, setSearch] = useState(filters.search ?? '');
    const [status, setStatus] = useState(filters.status || 'all');
    const [bookingType, setBookingType] = useState(
        filters.booking_type || 'all',
    );
    const [tableLoading, setTableLoading] = useState(false);

    useEffect(() => {
        setStatus(filters.status || 'all');
        setBookingType(filters.booking_type || 'all');
    }, [filters.status, filters.booking_type]);

    function navigateFilters(overrides: {
        search?: string;
        status?: string;
        booking_type?: string;
    }) {
        const nextSearch = overrides.search ?? search;
        const nextStatus = overrides.status ?? status;
        const nextType = overrides.booking_type ?? bookingType;

        setTableLoading(true);
        router.get(
            customerBookingsRoute(customer.id).url,
            {
                'filter[search]': nextSearch.trim() || undefined,
                'filter[status]':
                    nextStatus && nextStatus !== 'all' ? nextStatus : undefined,
                'filter[booking_type]':
                    nextType && nextType !== 'all' ? nextType : undefined,
            },
            {
                preserveState: true,
                replace: true,
                onFinish: () => setTableLoading(false),
            },
        );
    }

    function applyFilters(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        navigateFilters({ search });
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
                    <AppButton variant="outline" asChild>
                        <a href="/admin/bookings/export">Export Excel</a>
                    </AppButton>
                </div>

                <Tabs
                    value={status}
                    onValueChange={(value) => {
                        setStatus(value);
                        navigateFilters({ status: value });
                    }}
                    className="w-full space-y-4"
                >
                    <TabsList className="flex h-auto flex-wrap justify-start">
                        {STATUS_TABS.map((tab) => (
                            <TabsTrigger key={tab.value} value={tab.value}>
                                {tab.label}
                            </TabsTrigger>
                        ))}
                    </TabsList>
                </Tabs>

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
                                    <AppInput
                                        placeholder="Search booking #..."
                                        value={search}
                                        onChange={(e) =>
                                            setSearch(e.target.value)
                                        }
                                        className="w-64"
                                    />
                                    <AppSelect
                                        containerClassName="w-40"
                                        value={bookingType}
                                        onValueChange={(value) => {
                                            setBookingType(value);
                                            navigateFilters({
                                                booking_type: value,
                                            });
                                        }}
                                        placeholder="All types"
                                        options={[
                                            {
                                                value: 'all',
                                                label: 'All types',
                                            },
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
                                    <AppButton
                                        type="submit"
                                        size="sm"
                                        variant="secondary"
                                    >
                                        Search
                                    </AppButton>
                                    <AppButton
                                        type="button"
                                        size="sm"
                                        variant="outline"
                                        onClick={() => {
                                            setSearch('');
                                            setStatus('all');
                                            setBookingType('all');
                                            navigateFilters({
                                                search: '',
                                                status: 'all',
                                                booking_type: 'all',
                                            });
                                        }}
                                    >
                                        Reset
                                    </AppButton>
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
