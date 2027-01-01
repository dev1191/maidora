import { TrendingUp, Wallet } from 'lucide-react';
import {
    Area,
    AreaChart,
    Bar,
    BarChart,
    CartesianGrid,
    Cell,
    XAxis,
    YAxis,
} from 'recharts';
import { Badge } from '@/components/ui/badge';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import {
    type ChartConfig,
    ChartContainer,
    ChartLegend,
    ChartLegendContent,
    ChartTooltip,
    ChartTooltipContent,
} from '@/components/ui/chart';
import { fmtMoney, type PnlDailyPoint, type PnlSummary } from './pnl-types';

const DAILY_CHART_CONFIG = {
    revenue: {
        label: 'Revenue',
        color: '#10b981',
    },
    cost: {
        label: 'Cost',
        color: '#ef4444',
    },
    profit: {
        label: 'Profit',
        color: '#3b82f6',
    },
} satisfies ChartConfig;

const COST_CHART_CONFIG = {
    amount: {
        label: 'Amount',
    },
    shift_pay: {
        label: 'Shift Pay',
        color: '#3b82f6',
    },
    booking_bonus: {
        label: 'Booking Bonus',
        color: '#8b5cf6',
    },
    discounts: {
        label: 'Discounts',
        color: '#f59e0b',
    },
    referrals: {
        label: 'Referrals',
        color: '#ec4899',
    },
} satisfies ChartConfig;

export function PnlCharts({
    dailySeries,
    summary,
    currency = 'INR',
}: {
    dailySeries: PnlDailyPoint[];
    summary: PnlSummary;
    currency?: string;
}) {
    const costBreakdown = [
        {
            key: 'shift_pay',
            name: 'Shift Pay',
            amount: summary.worker_shift_cost,
            fill: 'var(--color-shift_pay)',
            dotClass: 'bg-blue-500',
        },
        {
            key: 'booking_bonus',
            name: 'Booking Bonus',
            amount: summary.worker_booking_cost,
            fill: 'var(--color-booking_bonus)',
            dotClass: 'bg-violet-500',
        },
        {
            key: 'discounts',
            name: 'Discounts',
            amount: summary.discounts_total,
            fill: 'var(--color-discounts)',
            dotClass: 'bg-amber-500',
        },
        {
            key: 'referrals',
            name: 'Referrals',
            amount: summary.referral_cost,
            fill: 'var(--color-referrals)',
            dotClass: 'bg-pink-500',
        },
    ];

    const totalCost =
        costBreakdown.reduce((acc, item) => acc + item.amount, 0) ||
        summary.total_cost;
    const hasDailyData = dailySeries.length > 0;
    const hasCostData = costBreakdown.some((item) => item.amount > 0);

    return (
        <div className="grid gap-6 lg:grid-cols-12">
            <Card className="flex flex-col lg:col-span-8">
                <CardHeader className="flex flex-col gap-3 border-b border-border/60 pb-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="space-y-1">
                        <CardTitle className="flex items-center gap-2 text-base">
                            <TrendingUp className="size-4 text-emerald-600 dark:text-emerald-400" />
                            Daily Revenue vs Cost vs Profit
                        </CardTitle>
                        <CardDescription>
                            Track daily net inflows, worker &amp; promo costs,
                            and net margin.
                        </CardDescription>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                        <Badge
                            variant="outline"
                            className="gap-1.5 font-normal tabular-nums"
                        >
                            <span className="size-2 rounded-full bg-emerald-500" />
                            {fmtMoney(currency, summary.net_revenue)}
                        </Badge>
                        <Badge
                            variant="outline"
                            className="gap-1.5 font-normal tabular-nums"
                        >
                            <span className="size-2 rounded-full bg-red-500" />
                            {fmtMoney(currency, summary.total_cost)}
                        </Badge>
                        <Badge
                            variant="secondary"
                            className="gap-1.5 font-medium tabular-nums"
                        >
                            <span className="size-2 rounded-full bg-blue-500" />
                            {fmtMoney(currency, summary.net_profit)}
                        </Badge>
                    </div>
                </CardHeader>
                <CardContent className="flex-1 pt-5">
                    {hasDailyData ? (
                        <ChartContainer
                            config={DAILY_CHART_CONFIG}
                            className="h-72 w-full"
                        >
                            <AreaChart
                                data={dailySeries}
                                margin={{
                                    left: 4,
                                    right: 12,
                                    top: 8,
                                    bottom: 0,
                                }}
                            >
                                <defs>
                                    <linearGradient
                                        id="pnlFillRevenue"
                                        x1="0"
                                        y1="0"
                                        x2="0"
                                        y2="1"
                                    >
                                        <stop
                                            offset="5%"
                                            stopColor="var(--color-revenue)"
                                            stopOpacity={0.28}
                                        />
                                        <stop
                                            offset="95%"
                                            stopColor="var(--color-revenue)"
                                            stopOpacity={0.02}
                                        />
                                    </linearGradient>
                                    <linearGradient
                                        id="pnlFillCost"
                                        x1="0"
                                        y1="0"
                                        x2="0"
                                        y2="1"
                                    >
                                        <stop
                                            offset="5%"
                                            stopColor="var(--color-cost)"
                                            stopOpacity={0.2}
                                        />
                                        <stop
                                            offset="95%"
                                            stopColor="var(--color-cost)"
                                            stopOpacity={0.02}
                                        />
                                    </linearGradient>
                                    <linearGradient
                                        id="pnlFillProfit"
                                        x1="0"
                                        y1="0"
                                        x2="0"
                                        y2="1"
                                    >
                                        <stop
                                            offset="5%"
                                            stopColor="var(--color-profit)"
                                            stopOpacity={0.22}
                                        />
                                        <stop
                                            offset="95%"
                                            stopColor="var(--color-profit)"
                                            stopOpacity={0.02}
                                        />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid
                                    vertical={false}
                                    strokeDasharray="3 3"
                                    strokeOpacity={0.4}
                                />
                                <XAxis
                                    dataKey="label"
                                    tickLine={false}
                                    axisLine={false}
                                    tickMargin={8}
                                    minTickGap={24}
                                />
                                <YAxis
                                    tickLine={false}
                                    axisLine={false}
                                    tickMargin={8}
                                    width={52}
                                    tickFormatter={(value: number) =>
                                        new Intl.NumberFormat(undefined, {
                                            notation: 'compact',
                                            maximumFractionDigits: 1,
                                        }).format(value)
                                    }
                                />
                                <ChartTooltip
                                    cursor={{ strokeDasharray: '3 3' }}
                                    content={
                                        <ChartTooltipContent
                                            indicator="dot"
                                            formatter={(value, name) => (
                                                <div className="flex w-full items-center justify-between gap-4">
                                                    <span className="text-muted-foreground">
                                                        {DAILY_CHART_CONFIG[
                                                            name as keyof typeof DAILY_CHART_CONFIG
                                                        ]?.label ?? name}
                                                    </span>
                                                    <span className="font-mono font-medium text-foreground tabular-nums">
                                                        {fmtMoney(
                                                            currency,
                                                            Number(value),
                                                        )}
                                                    </span>
                                                </div>
                                            )}
                                        />
                                    }
                                />
                                <ChartLegend content={<ChartLegendContent />} />
                                <Area
                                    type="monotone"
                                    dataKey="revenue"
                                    stroke="var(--color-revenue)"
                                    strokeWidth={2}
                                    fill="url(#pnlFillRevenue)"
                                />
                                <Area
                                    type="monotone"
                                    dataKey="cost"
                                    stroke="var(--color-cost)"
                                    strokeWidth={2}
                                    fill="url(#pnlFillCost)"
                                />
                                <Area
                                    type="monotone"
                                    dataKey="profit"
                                    stroke="var(--color-profit)"
                                    strokeWidth={2}
                                    fill="url(#pnlFillProfit)"
                                />
                            </AreaChart>
                        </ChartContainer>
                    ) : (
                        <div className="flex h-72 items-center justify-center rounded-lg border border-dashed border-border text-sm text-muted-foreground">
                            No daily financial activity for this period.
                        </div>
                    )}
                </CardContent>
            </Card>

            <Card className="flex flex-col lg:col-span-4">
                <CardHeader className="flex flex-row items-start justify-between gap-2 border-b border-border/60 pb-4">
                    <div className="space-y-1">
                        <CardTitle className="flex items-center gap-2 text-base">
                            <Wallet className="size-4 text-muted-foreground" />
                            Cost Breakdown
                        </CardTitle>
                        <CardDescription>
                            Share of payout &amp; incentive expenses.
                        </CardDescription>
                    </div>
                    <Badge
                        variant="outline"
                        className="shrink-0 font-mono text-xs tabular-nums"
                    >
                        {fmtMoney(currency, totalCost)}
                    </Badge>
                </CardHeader>
                <CardContent className="flex flex-1 flex-col justify-between gap-4 pt-5">
                    {hasCostData ? (
                        <ChartContainer
                            config={COST_CHART_CONFIG}
                            className="h-44 w-full"
                        >
                            <BarChart
                                data={costBreakdown}
                                layout="vertical"
                                margin={{
                                    left: 0,
                                    right: 12,
                                    top: 0,
                                    bottom: 0,
                                }}
                            >
                                <CartesianGrid
                                    horizontal={false}
                                    strokeDasharray="3 3"
                                    strokeOpacity={0.4}
                                />
                                <XAxis
                                    type="number"
                                    tickLine={false}
                                    axisLine={false}
                                    tickFormatter={(value: number) =>
                                        new Intl.NumberFormat(undefined, {
                                            notation: 'compact',
                                            maximumFractionDigits: 1,
                                        }).format(value)
                                    }
                                />
                                <YAxis
                                    type="category"
                                    dataKey="name"
                                    width={98}
                                    tickLine={false}
                                    axisLine={false}
                                />
                                <ChartTooltip
                                    cursor={{ fill: 'transparent' }}
                                    content={
                                        <ChartTooltipContent
                                            hideLabel
                                            formatter={(value) => (
                                                <span className="font-mono font-medium text-foreground tabular-nums">
                                                    {fmtMoney(
                                                        currency,
                                                        Number(value),
                                                    )}
                                                </span>
                                            )}
                                        />
                                    }
                                />
                                <Bar
                                    dataKey="amount"
                                    radius={[0, 6, 6, 0]}
                                    barSize={18}
                                >
                                    {costBreakdown.map((entry) => (
                                        <Cell
                                            key={entry.key}
                                            fill={entry.fill}
                                        />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ChartContainer>
                    ) : (
                        <div className="flex h-44 items-center justify-center rounded-lg border border-dashed border-border text-sm text-muted-foreground">
                            No costs recorded in this period.
                        </div>
                    )}

                    <div className="space-y-2 border-t border-border/60 pt-3">
                        {costBreakdown.map((item) => {
                            const share =
                                totalCost > 0
                                    ? (item.amount / totalCost) * 100
                                    : 0;

                            return (
                                <div
                                    key={item.key}
                                    className="flex items-center justify-between text-xs"
                                >
                                    <span className="flex items-center gap-2 text-muted-foreground">
                                        <span
                                            className={`size-2 rounded-full ${item.dotClass}`}
                                        />
                                        {item.name}
                                    </span>
                                    <span className="flex items-center gap-2 tabular-nums">
                                        <span className="text-muted-foreground">
                                            {share.toFixed(0)}%
                                        </span>
                                        <span className="font-medium text-foreground">
                                            {fmtMoney(currency, item.amount)}
                                        </span>
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
