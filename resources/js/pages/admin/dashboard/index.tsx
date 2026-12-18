import { Head, Link, router, usePage } from '@inertiajs/react';
import { useEcho } from '@laravel/echo-react';
import {
    Activity,
    AlertTriangle,
    Banknote,
    CalendarCheck,
    ChevronRight,
    CheckCircle2,
    CreditCard,
    FileText,
    Mail,
    Settings,
    Star,
    UserCheck,
    Wallet,
} from 'lucide-react';
import { AppButton } from '@/components/app-button';
import { Badge } from '@/components/ui/badge';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { dashboard } from '@/routes/admin';
import { refresh as refreshDashboard } from '@/routes/admin/dashboard';
import { index as contentIndex } from '@/routes/admin/content';
import { index as issuesIndex } from '@/routes/admin/issues';
import { edit as settingsEdit } from '@/routes/admin/settings';
import {
    type BookingTrendPoint,
    BookingsTrendChart,
} from './partials/bookings-trend-chart';
import { WorkerAvailabilityChart } from './partials/worker-availability-chart';
import { WorkerAvailabilityTrendChart } from './partials/worker-availability-trend-chart';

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
        revenueToday: number;
        payoutsPaidToday: number;
        pendingPayouts: number;
        totalWalletBalance: number;
        avgWorkerRating: number;
        totalReviewsCount: number;
        ratingDistribution: Record<string, number>;
    };
    recentContacts: Array<{
        id: number;
        name: string;
        subject: string;
        status: string;
        created_at: string;
    }>;
    bookingsTrend?: BookingTrendPoint[];
    workerAvailabilityTrend?: Array<{
        date: string;
        online: number;
        busy: number;
    }>;
};

export default function AdminDashboard({
    metrics,
    recentContacts,
    bookingsTrend = [],
    workerAvailabilityTrend = [],
}: Props) {
    const { name, auth } = usePage().props;

    const permissions = new Set(auth.permissions ?? []);
    const isSuperAdmin = (auth.roles ?? []).includes('super_admin');
    const can = (perm: string): boolean =>
        isSuperAdmin || permissions.has(perm);

    const handleRefresh = () => {
        router.visit(refreshDashboard(), {
            onSuccess: () => {
                router.visit(dashboard());
            },
        });
    };

    // Subscribe to Reverb private channel for real-time dashboard metric updates
    useEcho(
        'admin.dashboard',
        '.dashboard.metrics.updated',
        () => {
            handleRefresh();
        },
        [],
    );

    return (
        <>
            <Head title="Admin Dashboard" />

            <div className="max-w-8xl mx-auto flex w-full flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
                    <div className="space-y-1">
                        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
                            {name} Overview
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Live operations, dispatch fulfilment, and platform
                            activity.
                        </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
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
                                Median latency{' '}
                                {metrics.assignmentLatencyMedianSeconds}s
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
                                {metrics.revenueToday.toLocaleString()}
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
                                {(
                                    metrics.payoutsPaidToday / 100
                                ).toLocaleString()}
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
                                {(
                                    metrics.pendingPayouts / 100
                                ).toLocaleString()}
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
                                {metrics.totalWalletBalance.toLocaleString()}
                            </div>
                            <p className="mt-1 text-xs text-muted-foreground tabular-nums">
                                Total customer credits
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
                    <BookingsTrendChart data={bookingsTrend} />
                    <WorkerAvailabilityChart
                        online={metrics.workersOnlineCount}
                        idle={metrics.workersIdleCount}
                        busy={metrics.workersBusyCount}
                    />
                    <WorkerAvailabilityTrendChart
                        data={workerAvailabilityTrend}
                    />
                </div>

                <div className="grid gap-6 lg:grid-cols-12">
                    <Card className="lg:col-span-7">
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <div className="flex items-center gap-2">
                                <Mail className="h-4 w-4 text-muted-foreground" />
                                <CardTitle className="text-base">
                                    Recent Contact Submissions
                                </CardTitle>
                            </div>
                            <AppButton asChild size="sm" variant="outline">
                                <Link href={issuesIndex()}>
                                    View all
                                    <ChevronRight className="ml-1 h-3 w-3" />
                                </Link>
                            </AppButton>
                        </CardHeader>
                        <CardDescription>
                            Latest customer and partner inquiries.
                        </CardDescription>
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
    ],
};
