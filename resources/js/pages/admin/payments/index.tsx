import { Head, router } from '@inertiajs/react';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AppButton } from '@/components/app-button';
import { AppDateRangePicker } from '@/components/app-date-range';
import { AppInput } from '@/components/app-input';
import { AppSelect } from '@/components/app-select';
import { AppDataTable } from '@/components/app-datatable';
import type { PaginatedResponse } from '@/components/tables/data-table-pagination';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { index } from '@/routes/admin/payments';
import { createPaymentColumns } from './partials/payment-columns';
import type { PaymentRow } from './partials/payment-types';
import { PAYMENT_STATUSES, type PaymentTab } from './partials/payment-types';

export default function AdminPaymentsIndex({
    payments,
    filters,
    stats,
}: {
    payments: PaginatedResponse<PaymentRow>;
    filters: {
        status: string;
        type: string;
        search?: string;
        date_from?: string;
        date_to?: string;
    };
    stats: {
        paid_count: number;
        pending_count: number;
        refunded_count: number;
        bookings_count: number;
        servicepacks_count: number;
    };
}) {
    const [search, setSearch] = useState(filters.search ?? '');
    const [dateRange, setDateRange] = useState({
        from: filters.date_from ?? '',
        to: filters.date_to ?? '',
    });
    const [activeTab, setActiveTab] = useState<PaymentTab>(
        filters.type === 'servicepacks' ? 'servicepacks' : 'bookings',
    );
    const [tableLoading, setTableLoading] = useState(false);
    const { t } = useTranslation('admin');

    const columns = useMemo(() => createPaymentColumns(activeTab), [activeTab]);

    const navigateFilters = (overrides: {
        search?: string;
        status?: string;
        type?: PaymentTab;
        date_from?: string;
        date_to?: string;
    }) => {
        const nextStatus = overrides.status ?? filters.status;
        const nextType = overrides.type ?? activeTab;
        const nextSearch = overrides.search ?? search;
        const nextFrom = overrides.date_from ?? dateRange.from;
        const nextTo = overrides.date_to ?? dateRange.to;

        setTableLoading(true);
        router.get(
            index.url({
                query: {
                    'filter[search]': nextSearch || undefined,
                    'filter[status]':
                        !nextStatus || nextStatus === 'all'
                            ? undefined
                            : nextStatus,
                    'filter[type]': nextType,
                    'filter[date_from]': nextFrom || undefined,
                    'filter[date_to]': nextTo || undefined,
                },
            }),
            {},
            {
                preserveState: true,
                replace: true,
                onSuccess: () => setTableLoading(false),
                onError: () => setTableLoading(false),
            },
        );
    };

    const handleTabChange = (value: string) => {
        const tab = value as PaymentTab;
        setActiveTab(tab);
        navigateFilters({ type: tab });
    };

    const statusFilter = filters.status ?? 'all';

    return (
        <>
            <Head title={t('payments.title')} />

            <div className="max-w-8xl mx-auto flex w-full flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
                    <div className="space-y-1">
                        <h1 className="text-2xl font-semibold tracking-tight">
                            {t('payments.title')}
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            {t('payments.subtitle')}
                        </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 tabular-nums">
                        <AppButton
                            variant="outline"
                            size="sm"
                            asChild
                            className="focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.995]"
                        >
                            <a href="/admin/payments/export">
                                {t('payments.export_excel')}
                            </a>
                        </AppButton>
                        <Badge variant="secondary">
                            {t('payments.paid_count', {
                                count: stats.paid_count,
                            })}
                        </Badge>
                        <Badge variant="outline">
                            {t('payments.pending_count', {
                                count: stats.pending_count,
                            })}
                        </Badge>
                        <Badge variant="outline">
                            {stats.refunded_count} refunded
                        </Badge>
                    </div>
                </div>

                <Tabs
                    value={activeTab}
                    onValueChange={handleTabChange}
                    className="w-full space-y-4"
                >
                    <TabsList>
                        <TabsTrigger value="bookings">
                            Bookings ({stats.bookings_count})
                        </TabsTrigger>
                        <TabsTrigger value="servicepacks">
                            Service Packs ({stats.servicepacks_count})
                        </TabsTrigger>
                    </TabsList>

                    <TabsContent value="bookings">
                        <Card>
                            <CardHeader>
                                <CardTitle>Booking Payments</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <AppDataTable
                                    columns={columns}
                                    data={payments.data}
                                    paginated={payments}
                                    emptyMessage="No booking payments found."
                                    loading={tableLoading}
                                    toolbar={
                                        <div className="flex flex-wrap items-center gap-3">
                                            <div className="relative w-72">
                                                <AppInput
                                                    placeholder="Search reference, booking, customer..."
                                                    value={search}
                                                    onChange={(e) =>
                                                        setSearch(
                                                            e.target.value,
                                                        )
                                                    }
                                                />
                                            </div>
                                            <AppSelect
                                                containerClassName="w-48"
                                                value={statusFilter}
                                                onValueChange={(value) =>
                                                    navigateFilters({
                                                        status: value,
                                                    })
                                                }
                                                placeholder="All statuses"
                                                options={PAYMENT_STATUSES}
                                            />
                                            <AppDateRangePicker
                                                value={dateRange}
                                                onChange={(next) => {
                                                    setDateRange(next);
                                                    navigateFilters({
                                                        date_from: next.from,
                                                        date_to: next.to,
                                                    });
                                                }}
                                                containerClassName="w-48"
                                            />
                                            <AppButton
                                                type="button"
                                                size="sm"
                                                variant="outline"
                                                onClick={() => {
                                                    setSearch('');
                                                    setDateRange({
                                                        from: '',
                                                        to: '',
                                                    });
                                                    setTableLoading(true);
                                                    router.get(
                                                        index.url({
                                                            query: {
                                                                'filter[type]':
                                                                    activeTab,
                                                            },
                                                        }),
                                                        {},
                                                        {
                                                            preserveState: true,
                                                            replace: true,
                                                            onSuccess: () =>
                                                                setTableLoading(
                                                                    false,
                                                                ),
                                                            onError: () =>
                                                                setTableLoading(
                                                                    false,
                                                                ),
                                                        },
                                                    );
                                                }}
                                                className="focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.995]"
                                            >
                                                Reset
                                            </AppButton>
                                        </div>
                                    }
                                />
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="servicepacks">
                        <Card>
                            <CardHeader>
                                <CardTitle>Service Pack Payments</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <AppDataTable
                                    columns={columns}
                                    data={payments.data}
                                    paginated={payments}
                                    emptyMessage="No service pack payments found."
                                    loading={tableLoading}
                                    toolbar={
                                        <div className="flex flex-wrap items-center gap-3">
                                            <div className="relative w-72">
                                                <AppInput
                                                    placeholder="Search reference, customer..."
                                                    value={search}
                                                    onChange={(e) =>
                                                        setSearch(
                                                            e.target.value,
                                                        )
                                                    }
                                                />
                                            </div>
                                            <AppSelect
                                                containerClassName="w-48"
                                                value={statusFilter}
                                                onValueChange={(value) =>
                                                    navigateFilters({
                                                        status: value,
                                                    })
                                                }
                                                placeholder="All statuses"
                                                options={PAYMENT_STATUSES}
                                            />
                                            <AppDateRangePicker
                                                value={dateRange}
                                                onChange={(next) => {
                                                    setDateRange(next);
                                                    navigateFilters({
                                                        date_from: next.from,
                                                        date_to: next.to,
                                                    });
                                                }}
                                                containerClassName="w-48"
                                            />
                                            <AppButton
                                                type="button"
                                                size="sm"
                                                variant="outline"
                                                onClick={() => {
                                                    setSearch('');
                                                    setDateRange({
                                                        from: '',
                                                        to: '',
                                                    });
                                                    setTableLoading(true);
                                                    router.get(
                                                        index.url({
                                                            query: {
                                                                'filter[type]':
                                                                    activeTab,
                                                            },
                                                        }),
                                                        {},
                                                        {
                                                            preserveState: true,
                                                            replace: true,
                                                            onSuccess: () =>
                                                                setTableLoading(
                                                                    false,
                                                                ),
                                                            onError: () =>
                                                                setTableLoading(
                                                                    false,
                                                                ),
                                                        },
                                                    );
                                                }}
                                                className="focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.995]"
                                            >
                                                Reset
                                            </AppButton>
                                        </div>
                                    }
                                />
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </div>
        </>
    );
}
