import { Head, router } from '@inertiajs/react';
import { Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AppButton } from '@/components/app-button';
import { AppDataTable } from '@/components/app-datatable';
import { AppDateRangePicker } from '@/components/app-date-range';
import { AppInput } from '@/components/app-input';
import { AppSelect } from '@/components/app-select';
import type { PaginatedResponse } from '@/components/tables/data-table-pagination';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { index } from '@/routes/admin/bookings';
import { createBookingColumns } from './partials/booking-columns';
import type { BookingFilters, BookingRow } from './partials/booking-types';

type Props = {
    bookings: PaginatedResponse<BookingRow>;
    zones: Array<{ id: number; name: string }>;
    filters: BookingFilters;
};

const ACTIVE_STATUSES = [
    'pending',
    'searching',
    'assigned',
    'accepted',
    'arriving',
    'arrived',
    'in_progress',
];

export default function BookingsIndex({ bookings, zones, filters }: Props) {
    const { t } = useTranslation('admin');
    const [search, setSearch] = useState(filters.search);
    const [status, setStatus] = useState(filters.status);
    const [bookingType, setBookingType] = useState(filters.booking_type);
    const [zoneId, setZoneId] = useState(filters.zone_id);
    const [dateRange, setDateRange] = useState({
        from: filters.date_from ?? '',
        to: filters.date_to ?? '',
    });
    const [tableLoading, setTableLoading] = useState(false);

    const activeCount = bookings.data.filter((b) =>
        ACTIVE_STATUSES.includes(b.status),
    ).length;
    const completedCount = bookings.data.filter(
        (b) => b.status === 'completed',
    ).length;
    const cancelledCount = bookings.data.filter((b) =>
        b.status.startsWith('cancelled'),
    ).length;
    const scheduledCount = bookings.data.filter(
        (b) => b.booking_type === 'scheduled',
    ).length;

    const summary = [
        { label: t('bookings.total'), value: String(bookings.total) },
        { label: t('bookings.active_on_page'), value: String(activeCount) },
        {
            label: t('bookings.scheduled_on_page'),
            value: String(scheduledCount),
        },
        {
            label: t('bookings.completed_on_page'),
            value: String(completedCount),
        },
        {
            label: t('bookings.cancelled_on_page'),
            value: String(cancelledCount),
        },
    ];

    function submitFilters(nextStatus = status) {
        const params: Record<string, string> = {};
        if (search.trim() !== '') params['filter[search]'] = search.trim();
        if (nextStatus !== '') params['filter[status]'] = nextStatus;
        if (bookingType !== '') params['filter[booking_type]'] = bookingType;
        if (zoneId !== '') params['filter[zone_id]'] = zoneId;
        if (dateRange.from) params['filter[date_from]'] = dateRange.from;
        if (dateRange.to) params['filter[date_to]'] = dateRange.to;

        setTableLoading(true);
        router.get(index().url, params, {
            preserveState: true,
            replace: true,
            onSuccess: () => setTableLoading(false),
            onError: () => setTableLoading(false),
        });
    }

    function applyFilters(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        submitFilters(status);
    }

    const columns = useMemo(() => createBookingColumns(t), [t]);

    return (
        <>
            <Head title={t('bookings.title')} />

            <div className="max-w-8xl mx-auto flex w-full flex-1 flex-col gap-8 p-4 md:p-6">
                <header className="space-y-2 border-b border-border pb-6">
                    <h1 className="min-w-0 text-3xl font-semibold tracking-tight [overflow-wrap:break-word] text-foreground">
                        {t('bookings.title')}
                    </h1>
                    <p className="max-w-2xl text-sm text-muted-foreground">
                        {t('bookings.subtitle')}
                    </p>
                </header>

                <dl className="grid grid-cols-2 divide-y divide-border border-b border-border sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:grid-cols-5">
                    {summary.map((item) => (
                        <div
                            key={item.label}
                            className="flex flex-col gap-1 py-4 sm:px-5 sm:first:pl-0 sm:last:pr-0"
                        >
                            <dt className="text-xs text-muted-foreground">
                                {item.label}
                            </dt>
                            <dd className="text-2xl font-semibold tracking-tight text-foreground tabular-nums">
                                {item.value}
                            </dd>
                        </div>
                    ))}
                </dl>

                <Tabs
                    value={status || 'all'}
                    onValueChange={(v) => {
                        const next = v === 'all' ? '' : v;
                        setStatus(next);
                        submitFilters(next);
                    }}
                    className="w-full space-y-4"
                >
                    <TabsList>
                        {[
                            { value: 'all', label: t('bookings.tabs.all') },
                            {
                                value: 'pending',
                                label: t('bookings.tabs.pending'),
                            },
                            {
                                value: 'searching',
                                label: t('bookings.tabs.searching'),
                            },
                            {
                                value: 'assigned',
                                label: t('bookings.tabs.assigned'),
                            },
                            {
                                value: 'accepted',
                                label: t('bookings.tabs.accepted'),
                            },
                            {
                                value: 'in_progress',
                                label: t('bookings.tabs.in_progress'),
                            },
                            {
                                value: 'completed',
                                label: t('bookings.tabs.completed'),
                            },
                            {
                                value: 'cancelled',
                                label: t('bookings.tabs.cancelled'),
                            },
                        ].map((tab) => (
                            <TabsTrigger key={tab.value} value={tab.value}>
                                {tab.label}
                            </TabsTrigger>
                        ))}
                    </TabsList>
                </Tabs>

                <Card>
                    <CardHeader>
                        <CardTitle className="text-base">
                            {t('bookings.queue.title')}
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <AppDataTable
                            columns={columns}
                            data={bookings.data}
                            paginated={bookings}
                            emptyMessage="No bookings match your filters."
                            loading={tableLoading}
                            toolbar={
                                <form
                                    onSubmit={applyFilters}
                                    className="flex flex-wrap items-center gap-2"
                                >
                                    <div className="relative w-full min-w-[240px] sm:w-80">
                                        <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                                        <AppInput
                                            placeholder={t(
                                                'bookings.queue.search_placeholder',
                                            )}
                                            className="pl-9"
                                            value={search}
                                            onChange={(e) =>
                                                setSearch(e.target.value)
                                            }
                                        />
                                    </div>
                                    <AppSelect
                                        containerClassName="w-36"
                                        value={bookingType || 'all'}
                                        onValueChange={(v) =>
                                            setBookingType(v === 'all' ? '' : v)
                                        }
                                        placeholder="All types"
                                        options={[
                                            {
                                                value: 'all',
                                                label: t(
                                                    'bookings.queue.type_all',
                                                ),
                                            },
                                            {
                                                value: 'instant',
                                                label: t(
                                                    'bookings.queue.type_instant',
                                                ),
                                            },
                                            {
                                                value: 'scheduled',
                                                label: t(
                                                    'bookings.queue.type_scheduled',
                                                ),
                                            },
                                        ]}
                                    />
                                    <AppSelect
                                        containerClassName="w-40"
                                        value={zoneId || 'all'}
                                        onValueChange={(v) =>
                                            setZoneId(v === 'all' ? '' : v)
                                        }
                                        placeholder={t(
                                            'bookings.queue.zone_all',
                                        )}
                                        options={[
                                            {
                                                value: 'all',
                                                label: t(
                                                    'bookings.queue.zone_all',
                                                ),
                                            },
                                            ...zones.map((z) => ({
                                                value: String(z.id),
                                                label: z.name,
                                            })),
                                        ]}
                                    />
                                    <AppDateRangePicker
                                        containerClassName="w-60"
                                        value={dateRange}
                                        onChange={setDateRange}
                                        placeholder={t(
                                            'bookings.queue.date_range',
                                        )}
                                    />
                                    <AppButton type="submit" size="sm">
                                        {t('bookings.queue.btn_filter')}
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
