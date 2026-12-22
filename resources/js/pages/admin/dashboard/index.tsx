import { Head, Link, router, usePage } from '@inertiajs/react';
import { useEcho } from '@laravel/echo-react';
import {
    Activity,
    AlertTriangle,
    BarChart3,
    CalendarCheck,
    CheckCircle2,
    ChevronRight,
    FileText,
    Mail,
    MapPin,
    RefreshCw,
    Settings,
    UserCheck,
} from 'lucide-react';
import { useCallback, useMemo, useState } from 'react';
import { AppButton } from '@/components/app-button';
import { AppSelect } from '@/components/app-select';
import { Badge } from '@/components/ui/badge';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { dashboard } from '@/routes/admin';
import { index as contentIndex } from '@/routes/admin/content';
import { refresh as refreshDashboard } from '@/routes/admin/dashboard';
import { edit as settingsEdit } from '@/routes/admin/settings';

type ZoneOption = {
    id: number;
    name: string;
    code: string;
};

type Props = {
    metrics: {
        staffCount: number;
        customerCount: number;
        workerCount: number;
        openContactsCount: number;
        publishedFaqsCount: number;
        bookingsToday: number;
        searchingCount: number;
        assignmentLatencyMedianSeconds: number;
        assignmentLatencyP95Seconds: number;
        fulfilmentRatePercent: number;
        workersOnlineCount: number;
        workersIdleCount: number;
        workersBusyCount: number;
        openComplaintsCount: number;
        bookingStatusDistribution: Record<string, number>;
    };
    recentContacts: Array<{
        id: number;
        name: string;
        subject: string;
        status: string;
        created_at: string;
    }>;
    zones?: ZoneOption[];
    selectedZoneId?: number | null;
    lastUpdatedAt?: string | null;
};

export default function AdminDashboard({
    metrics,
    recentContacts,
    zones = [],
    selectedZoneId = null,
    lastUpdatedAt = null,
}: Props) {
    const { name, auth } = usePage().props;
    const [isRefreshing, setIsRefreshing] = useState(false);

    const permissions = new Set(auth.permissions ?? []);
    const isSuperAdmin = (auth.roles ?? []).includes('super_admin');
    const can = (perm: string): boolean =>
        isSuperAdmin || permissions.has(perm);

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

    const handleZoneChange = (value: string) => {
        router.get(
            dashboard().url,
            value === 'all' ? {} : { zone_id: Number(value) },
            {
                preserveState: true,
                preserveScroll: true,
                replace: true,
            },
        );
    };

    const handleRefresh = useCallback(() => {
        setIsRefreshing(true);
        router.post(
            refreshDashboard().url,
            {
                page: 'overview',
                ...(selectedZoneId ? { zone_id: selectedZoneId } : {}),
            },
            {
                preserveScroll: true,
                preserveState: true,
                onFinish: () => setIsRefreshing(false),
            },
        );
    }, [selectedZoneId]);

    useEcho(
        'admin.dashboard',
        '.dashboard.metrics.updated',
        () => {
            handleRefresh();
        },
        [handleRefresh],
    );

    const analyticsHref = selectedZoneId
        ? `/admin/dashboard/analytics?zone_id=${selectedZoneId}`
        : '/admin/dashboard/analytics';

    return (
        <>
            <Head title="Admin Overview" />

            <div className="max-w-8xl mx-auto flex w-full flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
                    <div className="space-y-1">
                        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
                            {name} Overview
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            {selectedZoneName
                                ? `Showing live operations for ${selectedZoneName}.`
                                : 'Live operations, dispatch fulfilment, and platform activity.'}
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
                                    onValueChange={handleZoneChange}
                                    options={zoneOptions}
                                    placeholder="All service areas"
                                    containerClassName="w-48"
                                    className="h-9"
                                />
                            </div>
                        )}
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
                        {can('dashboard.analytics') && (
                            <AppButton asChild size="sm" variant="outline">
                                <Link href={analyticsHref}>
                                    <BarChart3 className="mr-1.5 h-3.5 w-3.5" />
                                    Analytics
                                </Link>
                            </AppButton>
                        )}
                        {can('content.manage') && (
                            <AppButton asChild size="sm" variant="outline">
                                <Link href={contentIndex()}>
                                    <FileText className="mr-1.5 h-3.5 w-3.5" />
                                    Content
                                </Link>
                            </AppButton>
                        )}
                        {can('settings.manage') && (
                            <AppButton asChild size="sm">
                                <Link href={settingsEdit()}>
                                    <Settings className="mr-1.5 h-3.5 w-3.5" />
                                    Settings
                                </Link>
                            </AppButton>
                        )}
                    </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium text-muted-foreground">
                                Bookings Today
                            </CardTitle>
                            <CalendarCheck className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-semibold text-foreground tabular-nums">
                                {metrics.bookingsToday}
                            </div>
                            <p className="mt-1 text-xs text-muted-foreground tabular-nums">
                                {metrics.searchingCount} searching for worker
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium text-muted-foreground">
                                Fulfilment Rate
                            </CardTitle>
                            <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-semibold text-foreground tabular-nums">
                                {metrics.fulfilmentRatePercent}%
                            </div>
                            <p className="mt-1 text-xs text-muted-foreground tabular-nums">
                                Median {metrics.assignmentLatencyMedianSeconds}s
                                {' · '}P95 {metrics.assignmentLatencyP95Seconds}
                                s
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium text-muted-foreground">
                                Workers Online
                            </CardTitle>
                            <UserCheck className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-semibold text-foreground tabular-nums">
                                {metrics.workersOnlineCount}
                            </div>
                            <p className="mt-1 text-xs text-muted-foreground tabular-nums">
                                {metrics.workersIdleCount} idle,{' '}
                                {metrics.workersBusyCount} busy
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium text-muted-foreground">
                                Open Issues
                            </CardTitle>
                            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-semibold text-foreground tabular-nums">
                                {metrics.openComplaintsCount}
                            </div>
                            <p className="mt-1 text-xs text-muted-foreground tabular-nums">
                                {metrics.openContactsCount} unread contacts
                            </p>
                        </CardContent>
                    </Card>
                </div>

                <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-6">
                    {Object.entries(metrics.bookingStatusDistribution).map(
                        ([status, count]) => (
                            <Card key={status}>
                                <CardContent className="p-3">
                                    <div className="flex items-center justify-between">
                                        <span className="text-xs font-medium text-muted-foreground capitalize">
                                            {status.replaceAll('_', ' ')}
                                        </span>
                                        <Badge
                                            variant={
                                                status === 'completed'
                                                    ? 'success'
                                                    : status === 'cancelled'
                                                      ? 'destructive'
                                                      : status ===
                                                              'searching' ||
                                                          status === 'pending'
                                                        ? 'warning'
                                                        : 'secondary'
                                            }
                                        >
                                            {count}
                                        </Badge>
                                    </div>
                                </CardContent>
                            </Card>
                        ),
                    )}
                </div>

                <div className="grid gap-6 lg:grid-cols-12">
                    <Card className="lg:col-span-7">
                        <CardHeader className="flex flex-row items-start justify-between gap-4">
                            <div className="space-y-1">
                                <div className="flex items-center gap-2">
                                    <Mail className="h-4 w-4 text-muted-foreground" />
                                    <CardTitle className="text-base">
                                        Recent Contact Submissions
                                    </CardTitle>
                                </div>
                                <CardDescription>
                                    Latest customer and partner inquiries.
                                </CardDescription>
                            </div>
                            {can('content.manage') && (
                                <AppButton asChild size="sm" variant="outline">
                                    <Link href={contentIndex()}>
                                        View all
                                        <ChevronRight className="ml-1 h-3 w-3" />
                                    </Link>
                                </AppButton>
                            )}
                        </CardHeader>
                        <CardContent className="divide-y divide-border">
                            {recentContacts.length === 0 ? (
                                <p className="py-4 text-sm text-muted-foreground">
                                    No contact submissions yet.
                                </p>
                            ) : (
                                recentContacts.map((item) => (
                                    <div
                                        key={item.id}
                                        className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0"
                                    >
                                        <div className="min-w-0">
                                            <p className="truncate text-sm font-medium text-foreground">
                                                {item.subject}
                                            </p>
                                            <p className="truncate text-xs text-muted-foreground tabular-nums">
                                                {item.name} — {item.created_at}
                                            </p>
                                        </div>
                                        <Badge variant="secondary">
                                            {item.status}
                                        </Badge>
                                    </div>
                                ))
                            )}
                        </CardContent>
                    </Card>

                    <Card className="lg:col-span-5">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-base">
                                <Activity className="h-4 w-4 text-muted-foreground" />
                                Platform Directory
                            </CardTitle>
                            <CardDescription>
                                Active accounts and published content.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="divide-y divide-border text-sm">
                            <div className="flex justify-between py-2.5 first:pt-0">
                                <span className="text-muted-foreground">
                                    Customers
                                </span>
                                <span className="font-medium text-foreground tabular-nums">
                                    {metrics.customerCount}
                                </span>
                            </div>
                            <div className="flex justify-between py-2.5">
                                <span className="text-muted-foreground">
                                    Workers
                                    {selectedZoneName
                                        ? ` (${selectedZoneName})`
                                        : ''}
                                </span>
                                <span className="font-medium text-foreground tabular-nums">
                                    {metrics.workerCount}
                                </span>
                            </div>
                            <div className="flex justify-between py-2.5">
                                <span className="text-muted-foreground">
                                    Staff & Admins
                                </span>
                                <span className="font-medium text-foreground tabular-nums">
                                    {metrics.staffCount}
                                </span>
                            </div>
                            <div className="flex justify-between py-2.5 last:pb-0">
                                <span className="text-muted-foreground">
                                    Published FAQs
                                </span>
                                <span className="font-medium text-foreground tabular-nums">
                                    {metrics.publishedFaqsCount}
                                </span>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </>
    );
}

AdminDashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
        {
            title: 'Overview',
            href: dashboard(),
        },
    ],
};
