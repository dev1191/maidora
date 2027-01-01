import { Head, Link, router, usePage } from '@inertiajs/react';
import { LayoutGrid, MapPin, RefreshCw } from 'lucide-react';
import { useCallback, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AppButton } from '@/components/app-button';
import { AppSelect } from '@/components/app-select';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { dashboard } from '@/routes/admin';
import { refresh as refreshDashboard } from '@/routes/admin/dashboard';
import {
    AnalyticsKpiGrid,
    type AnalyticsMetrics,
} from './partials/analytics-kpi-grid';
import {
    type BookingTrendPoint,
    BookingsTrendChart,
} from './partials/bookings-trend-chart';
import { WorkerAvailabilityChart } from './partials/worker-availability-chart';
import { WorkerAvailabilityTrendChart } from './partials/worker-availability-trend-chart';

type ZoneOption = {
    id: number;
    name: string;
    code: string;
};

type Props = {
    metrics: AnalyticsMetrics;
    bookingsTrend?: BookingTrendPoint[];
    workerAvailabilityTrend?: Array<{
        date: string;
        online: number;
        busy: number;
    }>;
    zones?: ZoneOption[];
    selectedZoneId?: number | null;
    selectedDays?: number;
    lastUpdatedAt?: string | null;
};

const DATE_RANGE_OPTIONS = [
    { value: '7', label: 'Last 7 days' },
    { value: '30', label: 'Last 30 days' },
    { value: '90', label: 'Last 90 days' },
];

export default function AdminDashboardAnalytics({
    metrics,
    bookingsTrend = [],
    workerAvailabilityTrend = [],
    zones = [],
    selectedZoneId = null,
    selectedDays = 7,
    lastUpdatedAt = null,
}: Props) {
    const { name } = usePage().props;
    const { t } = useTranslation(['admin', 'common']);
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [isFiltering, setIsFiltering] = useState(false);

    const formattedLastUpdated = useMemo(() => {
        if (!lastUpdatedAt) {
            return null;
        }

        const parsed = new Date(lastUpdatedAt);
        if (Number.isNaN(parsed.getTime())) {
            return null;
        }

        return parsed.toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
        });
    }, [lastUpdatedAt]);

    const zoneOptions = useMemo(
        () => [
            { value: 'all', label: 'All service areas' },
            ...zones.map((zone) => ({
                value: String(zone.id),
                label: zone.name,
            })),
        ],
        [zones],
    );

    const selectedZoneName = useMemo(() => {
        if (!selectedZoneId) {
            return null;
        }

        return zones.find((z) => z.id === selectedZoneId)?.name ?? null;
    }, [selectedZoneId, zones]);

    const visitWithFilters = (zoneValue: string, daysValue: string) => {
        const params: Record<string, number> = {};
        if (zoneValue !== 'all') {
            params.zone_id = Number(zoneValue);
        }
        if (daysValue !== '7') {
            params.days = Number(daysValue);
        }

        router.get('/admin/dashboard/analytics', params, {
            preserveState: true,
            preserveScroll: true,
            replace: true,
            onStart: () => setIsFiltering(true),
            onFinish: () => setIsFiltering(false),
        });
    };

    const handleRefresh = useCallback(() => {
        setIsRefreshing(true);
        router.post(
            refreshDashboard().url,
            {
                page: 'analytics',
                days: selectedDays,
                ...(selectedZoneId ? { zone_id: selectedZoneId } : {}),
            },
            {
                preserveScroll: true,
                preserveState: true,
                onFinish: () => setIsRefreshing(false),
            },
        );
    }, [selectedZoneId, selectedDays]);

    return (
        <>
            <Head title="Dashboard Analytics" />

            <div className="max-w-8xl mx-auto flex w-full flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
                    <div className="space-y-1">
                        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
                            {t('admin:dashboard.analytics_title', { name })}
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            {selectedZoneName
                                ? t('admin:dashboard.analytics_subtitle_zone', {
                                      zone: selectedZoneName,
                                      days: selectedDays,
                                  })
                                : t('admin:dashboard.analytics_subtitle', {
                                      days: selectedDays,
                                  })}
                            {formattedLastUpdated
                                ? ` ${t('admin:dashboard.updated_at', {
                                      time: formattedLastUpdated,
                                  })}`
                                : ''}
                        </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                        {zones.length > 0 && (
                            <div className="flex items-center gap-1.5">
                                <MapPin className="h-4 w-4 text-muted-foreground" />
                                <AppSelect
                                    aria-label="Filter by service area"
                                    value={
                                        selectedZoneId
                                            ? String(selectedZoneId)
                                            : 'all'
                                    }
                                    onValueChange={(value) =>
                                        visitWithFilters(
                                            value,
                                            String(selectedDays),
                                        )
                                    }
                                    options={zoneOptions}
                                    placeholder="All service areas"
                                    containerClassName="w-48"
                                    className="h-9"
                                />
                            </div>
                        )}
                        <AppSelect
                            aria-label="Filter by date range"
                            value={String(selectedDays)}
                            onValueChange={(value) =>
                                visitWithFilters(
                                    selectedZoneId
                                        ? String(selectedZoneId)
                                        : 'all',
                                    value,
                                )
                            }
                            options={DATE_RANGE_OPTIONS}
                            containerClassName="w-36"
                            className="h-9"
                        />
                        <AppButton
                            size="sm"
                            variant="outline"
                            onClick={handleRefresh}
                            loading={isRefreshing}
                        >
                            <RefreshCw className="mr-1.5 h-3.5 w-3.5" />
                            {t('common:refresh')}
                        </AppButton>
                        <AppButton asChild size="sm" variant="outline">
                            <Link href={dashboard()}>
                                <LayoutGrid className="mr-1.5 h-3.5 w-3.5" />
                                {t('admin:nav.overview')}
                            </Link>
                        </AppButton>
                    </div>
                </div>

                {isFiltering || isRefreshing ? (
                    <div className="flex flex-col gap-6">
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                            {Array.from({ length: 4 }).map((_, idx) => (
                                <Card key={idx}>
                                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                                        <Skeleton className="h-3.5 w-28" />
                                        <Skeleton className="size-8 rounded-md" />
                                    </CardHeader>
                                    <CardContent className="space-y-2">
                                        <Skeleton className="h-7 w-24" />
                                        <Skeleton className="h-3 w-32" />
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                        <div className="grid gap-6 lg:grid-cols-3">
                            {Array.from({ length: 3 }).map((_, idx) => (
                                <Card key={idx}>
                                    <CardHeader className="pb-3">
                                        <Skeleton className="h-4 w-40" />
                                        <Skeleton className="h-3 w-28" />
                                    </CardHeader>
                                    <CardContent>
                                        <Skeleton className="h-64 w-full rounded-lg" />
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>
                ) : (
                    <>
                        <AnalyticsKpiGrid metrics={metrics} />

                        <div className="grid gap-6 lg:grid-cols-3">
                            <BookingsTrendChart
                                data={bookingsTrend}
                                days={selectedDays}
                            />
                            <WorkerAvailabilityChart
                                online={metrics.workersOnlineCount}
                                idle={metrics.workersIdleCount}
                                busy={metrics.workersBusyCount}
                            />
                            <WorkerAvailabilityTrendChart
                                data={workerAvailabilityTrend}
                                days={selectedDays}
                            />
                        </div>
                    </>
                )}
            </div>
        </>
    );
}

AdminDashboardAnalytics.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
        {
            title: 'Analytics',
            href: '/admin/dashboard/analytics',
        },
    ],
};
