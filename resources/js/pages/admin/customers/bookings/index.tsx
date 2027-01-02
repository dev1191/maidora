import { Head, router } from '@inertiajs/react';
import { useEffect, useMemo, useState } from 'react';
import i18n from '@/i18n';
import { useTranslation } from 'react-i18next';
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
import {
    CustomerBookingStatsCards,
    type CustomerBookingStats,
} from './partials/customer-booking-stats';
import type { CustomerRow } from '../partials/types';

const STATUS_TABS = [
    { value: 'all', label: 'all' },
    { value: 'pending', label: 'pending' },
    { value: 'confirmed', label: 'confirmed' },
    { value: 'assigned', label: 'assigned' },
    { value: 'in_progress', label: 'in_progress' },
    { value: 'failed', label: 'failed' },
    { value: 'completed', label: 'completed' },
    { value: 'cancelled', label: 'cancelled' },
];

export default function CustomerBookingsIndex({
    customer,
    bookings,
    filters,
    stats,
}: {
    customer: CustomerRow;
    bookings: PaginatedResponse<CustomerBookingRow>;
    filters: { search: string; status: string; booking_type: string };
    stats?: CustomerBookingStats;
    stats?: CustomerBookingStats;
}) {
    const { t } = useTranslation('admin');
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

    const columns = useMemo(() => getCustomerBookingColumns(t), []);

    return (
        <>
            <Head
                title={t('customer_bookings.title', {
                    name: customer.display_name,
                })}
            />

            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            {t('customer_bookings.title', {
                                name: customer.display_name,
                            })}
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            {t('customer_bookings.subtitle', {
                                email: customer.email ?? 'No email',
                            })}
                        </p>
                    </div>
                    <AppButton variant="outline" asChild>
                        <a href="/admin/bookings/export">
                            {t('customer_bookings.export_excel')}
                        </a>
                    </AppButton>
                </div>

                {stats && <CustomerBookingStatsCards stats={stats} />}

                {stats && <CustomerBookingStatsCards stats={stats} />}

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
                                {t(`customer_bookings.tabs.${tab.value}`)}
                            </TabsTrigger>
                        ))}
                    </TabsList>
                </Tabs>

                <Card>
                    <CardHeader>
                        <CardTitle>{t('customer_bookings.history')}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <AppDataTable
                            columns={columns}
                            data={bookings.data}
                            paginated={bookings}
                            showColumnToggle
                            emptyMessage={t('customer_bookings.empty')}
                            loading={tableLoading}
                            toolbar={
                                <form
                                    onSubmit={applyFilters}
                                    className="flex flex-wrap items-center gap-2"
                                >
                                    <AppInput
                                        placeholder={t(
                                            'customer_bookings.search_placeholder',
                                        )}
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
                                        placeholder={t(
                                            'customer_bookings.type_all',
                                        )}
                                        options={[
                                            {
                                                value: 'all',
                                                label: t(
                                                    'customer_bookings.type_all',
                                                ),
                                            },
                                            {
                                                value: 'instant',
                                                label: t(
                                                    'customer_bookings.type_instant',
                                                ),
                                            },
                                            {
                                                value: 'scheduled',
                                                label: t(
                                                    'customer_bookings.type_scheduled',
                                                ),
                                            },
                                        ]}
                                    />
                                    <AppButton
                                        type="submit"
                                        size="sm"
                                        variant="secondary"
                                    >
                                        {t('customer_bookings.btn_search')}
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
                                        {t('customer_bookings.btn_reset')}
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
            {
                title: i18n.t('customer_bookings.title', {
                    name: customer?.display_name ?? 'Customer',
                }),
            },
        ],
    };
};
