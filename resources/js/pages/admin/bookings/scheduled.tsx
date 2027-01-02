import { Head, router } from '@inertiajs/react';
import { CalendarClock, Download } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AppButton } from '@/components/app-button';
import type { PaginatedResponse } from '@/components/tables/data-table-pagination';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
    ScheduledBookingList,
    type ScheduledBookingRow,
} from './partials/scheduled-booking-list';

type Props = {
    stats: {
        total: number;
        today: number;
        confirmed: number;
        unassigned: number;
    };
    bookings: PaginatedResponse<ScheduledBookingRow>;
    zones: Array<{ id: number; name: string }>;
    filters: {
        search: string;
        status: string;
        zone_id: string;
    };
};

export default function ScheduledBookingsPage({
    stats,
    bookings,
    zones,
    filters,
}: Props) {
    const { t } = useTranslation('admin');
    const [activeStatus, setActiveStatus] = useState(filters.status || 'all');

    const statusTabs = [
        { value: 'all', label: t('bookings.tabs.all') },
        { value: 'pending', label: t('bookings.tabs.pending') },
        { value: 'searching', label: t('bookings.tabs.searching') },
        { value: 'assigned', label: t('bookings.tabs.assigned') },
        { value: 'accepted', label: t('bookings.tabs.accepted') },
        { value: 'in_progress', label: t('bookings.tabs.in_progress') },
        { value: 'completed', label: t('bookings.tabs.completed') },
        { value: 'cancelled', label: t('bookings.tabs.cancelled') },
    ];

    function handleStatusTab(next: string) {
        setActiveStatus(next);
        router.get(
            '/admin/bookings/scheduled',
            {
                search: filters.search || undefined,
                zone_id: filters.zone_id || undefined,
                status: next === 'all' ? undefined : next,
            },
            { preserveState: true, replace: true },
        );
    }

    const summary = [
        {
            label: t('bookings.scheduled_stats.total'),
            value: String(stats.total),
        },
        {
            label: t('bookings.scheduled_stats.today'),
            value: String(stats.today),
        },
        {
            label: t('bookings.scheduled_stats.confirmed'),
            value: String(stats.confirmed),
        },
        {
            label: t('bookings.scheduled_stats.unassigned'),
            value: String(stats.unassigned),
        },
    ];

    return (
        <>
            <Head title={t('bookings.scheduled.title')} />

            <div className="max-w-8xl mx-auto flex w-full flex-1 flex-col gap-6 p-4 md:p-6">
                <header className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-6">
                    <div className="space-y-2">
                        <div className="flex items-center gap-2.5">
                            <span className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                <CalendarClock className="size-4" />
                            </span>
                            <h1 className="min-w-0 text-3xl font-semibold tracking-tight [overflow-wrap:break-word] text-foreground">
                                {t('bookings.scheduled.title')}
                            </h1>
                        </div>
                        <p className="max-w-2xl text-sm text-muted-foreground">
                            {t('bookings.scheduled.subtitle')}
                        </p>
                    </div>
                    <AppButton variant="outline" size="sm" asChild>
                        <a
                            href="/admin/bookings/export?booking_type=scheduled"
                            className="inline-flex items-center gap-1.5"
                        >
                            <Download className="size-4" />
                            {t('bookings.scheduled.export_excel')}
                        </a>
                    </AppButton>
                </header>

                <dl className="grid grid-cols-2 divide-y divide-border rounded-xl border border-border bg-card sm:grid-cols-4 sm:divide-x sm:divide-y-0">
                    {summary.map((item) => (
                        <div
                            key={item.label}
                            className="flex flex-col gap-1 px-5 py-4"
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
                    value={activeStatus}
                    onValueChange={handleStatusTab}
                    className="w-full space-y-4"
                >
                    <TabsList className="flex flex-wrap">
                        {statusTabs.map((tab) => (
                            <TabsTrigger key={tab.value} value={tab.value}>
                                {tab.label}
                            </TabsTrigger>
                        ))}
                    </TabsList>
                </Tabs>

                <ScheduledBookingList
                    bookings={bookings}
                    zones={zones}
                    filters={{
                        ...filters,
                        status: activeStatus === 'all' ? '' : activeStatus,
                    }}
                />
            </div>
        </>
    );
}
