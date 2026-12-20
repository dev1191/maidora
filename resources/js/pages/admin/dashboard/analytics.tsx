import { Head, Link, router, usePage } from '@inertiajs/react';
import {
    AlertTriangle,
    Banknote,
    CheckCircle2,
    CreditCard,
    FileText,
    LayoutGrid,
    MapPin,
    RefreshCw,
    Star,
    Wallet,
} from 'lucide-react';
import { useCallback, useMemo, useState } from 'react';
import { AppButton } from '@/components/app-button';
import { AppSelect } from '@/components/app-select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { dashboard } from '@/routes/admin';
import { refresh as refreshDashboard } from '@/routes/admin/dashboard';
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
    metrics: {
        workersOnlineCount: number;
        workersIdleCount: number;
        workersBusyCount: number;
        revenueToday: number;
        payoutsPaidToday: number;
        pendingPayouts: number;
        totalWalletBalance: number;
        avgWorkerRating: number;
        totalReviewsCount: number;
        ratingDistribution: Record<string, number>;
    };
    bookingsTrend?: BookingTrendPoint[];
    workerAvailabilityTrend?: Array<{
        date: string;
        online: number;
        busy: number;
    }>;
    zones?: ZoneOption[];
    selectedZoneId?: number | null;
    selectedDays?: number;
    currency?: string;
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
    currency = 'INR',
    lastUpdatedAt = null,
}: Props) {
    const { name } = usePage().props;
    const [isRefreshing, setIsRefreshing] = useState(false);

    const formatCurrency = useMemo(() => {
        try {
            return new Intl.NumberFormat('en-IN', {
                style: 'currency',
                currency,
                maximumFractionDigits: 2,
            });
        } catch {
            return null;
        }
    }, [currency]);

    const formatMoney = (amount: number): string => {
        if (formatCurrency) {
            return formatCurrency.format(amount);
        }

        return `${currency} ${amount.toLocaleString()}`;
    };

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
                            {name} Analytics
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            {selectedZoneName
                                ? `Finance, ratings, and ${selectedDays}-day trends for ${selectedZoneName}.`
                                : `Finance, ratings, and ${selectedDays}-day platform trends.`}
                            {formattedLastUpdated
                                ? ` Updated ${formattedLastUpdated}.`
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
                            disabled={isRefreshing}
                        >
                            <RefreshCw
                                className={`mr-1.5 h-3.5 w-3.5 ${isRefreshing ? 'animate-spin' : ''}`}
                            />
                            Refresh
                        </AppButton>
                        <AppButton asChild size="sm" variant="outline">
                            <Link href={dashboard()}>
                                <LayoutGrid className="mr-1.5 h-3.5 w-3.5" />
                                Overview
                            </Link>
                        </AppButton>
                    </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium text-muted-foreground">
                                Revenue Today
                            </CardTitle>
                            <CreditCard className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-semibold text-foreground tabular-nums">
                                {formatMoney(metrics.revenueToday)}
                            </div>
                            <p className="mt-1 text-xs text-muted-foreground tabular-nums">
                                Gross booking revenue
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium text-muted-foreground">
                                Payouts Paid Today
                            </CardTitle>
                            <Banknote className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-semibold text-foreground tabular-nums">
                                {formatMoney(metrics.payoutsPaidToday / 100)}
                            </div>
                            <p className="mt-1 text-xs text-muted-foreground tabular-nums">
                                Paid to workers
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium text-muted-foreground">
                                Pending Payouts
                            </CardTitle>
                            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-semibold text-foreground tabular-nums">
                                {formatMoney(metrics.pendingPayouts / 100)}
                            </div>
                            <p className="mt-1 text-xs text-muted-foreground tabular-nums">
                                Awaiting processing
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium text-muted-foreground">
                                Customer Wallet Balance
                            </CardTitle>
                            <Wallet className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-semibold text-foreground tabular-nums">
                                {formatMoney(metrics.totalWalletBalance)}
                            </div>
                            <p className="mt-1 text-xs text-muted-foreground tabular-nums">
                                Total customer credits (all areas)
                            </p>
                        </CardContent>
                    </Card>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium text-muted-foreground">
                                Avg. Worker Rating
                            </CardTitle>
                            <Star className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-semibold text-foreground tabular-nums">
                                {metrics.avgWorkerRating.toFixed(1)} / 5
                            </div>
                            <p className="mt-1 text-xs text-muted-foreground tabular-nums">
                                {metrics.totalReviewsCount} reviews
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium text-muted-foreground">
                                Total Reviews
                            </CardTitle>
                            <FileText className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-semibold text-foreground tabular-nums">
                                {metrics.totalReviewsCount}
                            </div>
                            <p className="mt-1 text-xs text-muted-foreground tabular-nums">
                                Customer reviews submitted
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium text-muted-foreground">
                                5-Star Reviews
                            </CardTitle>
                            <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-semibold text-foreground tabular-nums">
                                {metrics.ratingDistribution['5'] ?? 0}
                            </div>
                            <p className="mt-1 text-xs text-muted-foreground tabular-nums">
                                Top-rated feedback
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium text-muted-foreground">
                                1-2 Star Reviews
                            </CardTitle>
                            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-semibold text-foreground tabular-nums">
                                {(metrics.ratingDistribution['1'] ?? 0) +
                                    (metrics.ratingDistribution['2'] ?? 0)}
                            </div>
                            <p className="mt-1 text-xs text-muted-foreground tabular-nums">
                                Needs attention
                            </p>
                        </CardContent>
                    </Card>
                </div>

                <div className="grid gap-6 lg:grid-cols-3">
                    <BookingsTrendChart
                        data={bookingsTrend}
                        days={selectedDays}
                        currency={currency}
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
