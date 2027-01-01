import {
    AlertTriangle,
    Banknote,
    CheckCircle2,
    CreditCard,
    FileText,
    Star,
    Wallet,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export type AnalyticsMetrics = {
    workersOnlineCount: number;
    workersIdleCount: number;
    workersBusyCount: number;
    revenueToday: number;
    revenueTodayFormatted: string;
    payoutsPaidToday: number;
    payoutsPaidTodayFormatted: string;
    pendingPayouts: number;
    pendingPayoutsFormatted: string;
    totalWalletBalance: number;
    totalWalletBalanceFormatted: string;
    avgWorkerRating: number;
    totalReviewsCount: number;
    ratingDistribution: Record<string, number>;
};

export function AnalyticsKpiGrid({ metrics }: { metrics: AnalyticsMetrics }) {
    const financeCards = [
        {
            title: 'Revenue Today',
            value: metrics.revenueTodayFormatted,
            subtitle: 'Gross booking revenue',
            icon: CreditCard,
        },
        {
            title: 'Payouts Paid Today',
            value: metrics.payoutsPaidTodayFormatted,
            subtitle: 'Paid to workers',
            icon: Banknote,
        },
        {
            title: 'Pending Payouts',
            value: metrics.pendingPayoutsFormatted,
            subtitle: 'Awaiting processing',
            icon: AlertTriangle,
        },
        {
            title: 'Customer Wallet Balance',
            value: metrics.totalWalletBalanceFormatted,
            subtitle: 'Total customer credits (all areas)',
            icon: Wallet,
        },
    ];

    const ratingCards = [
        {
            title: 'Avg. Worker Rating',
            value: `${metrics.avgWorkerRating.toFixed(1)} / 5`,
            subtitle: `${metrics.totalReviewsCount} reviews`,
            icon: Star,
        },
        {
            title: 'Total Reviews',
            value: String(metrics.totalReviewsCount),
            subtitle: 'Customer reviews submitted',
            icon: FileText,
        },
        {
            title: '5-Star Reviews',
            value: String(metrics.ratingDistribution['5'] ?? 0),
            subtitle: 'Top-rated feedback',
            icon: CheckCircle2,
        },
        {
            title: '1-2 Star Reviews',
            value: String(
                (metrics.ratingDistribution['1'] ?? 0) +
                    (metrics.ratingDistribution['2'] ?? 0),
            ),
            subtitle: 'Needs attention',
            icon: AlertTriangle,
        },
    ];

    return (
        <>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {financeCards.map(({ title, value, subtitle, icon: Icon }) => (
                    <Card key={title}>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium text-muted-foreground">
                                {title}
                            </CardTitle>
                            <Icon className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-semibold text-foreground tabular-nums">
                                {value}
                            </div>
                            <p className="mt-1 text-xs text-muted-foreground tabular-nums">
                                {subtitle}
                            </p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {ratingCards.map(({ title, value, subtitle, icon: Icon }) => (
                    <Card key={title}>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium text-muted-foreground">
                                {title}
                            </CardTitle>
                            <Icon className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-4xl font-bold text-foreground tabular-nums">
                                {value}
                            </div>
                            <p className="mt-1 text-xs text-muted-foreground tabular-nums">
                                {subtitle}
                            </p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </>
    );
}
