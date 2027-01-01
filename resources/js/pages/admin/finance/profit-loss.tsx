import { Head, router } from '@inertiajs/react';
import {
    Banknote,
    Calendar,
    Download,
    MapPin,
    PiggyBank,
    Printer,
    TrendingDown,
    TrendingUp,
    Wallet,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AppButton } from '@/components/app-button';
import { AppDataTable } from '@/components/app-datatable';
import { AppDateRangePicker } from '@/components/app-date-range';
import { AppSelect } from '@/components/app-select';
import { Badge } from '@/components/ui/badge';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { PnlCharts } from './partials/pnl-charts';
import { PnlStatementCard } from './partials/pnl-statement-card';
import type { PnlReport } from './partials/pnl-types';
import { createPnlZoneColumns } from './partials/pnl-zone-columns';

type ZoneOption = { id: number; name: string };

function ChangeBadge({ value }: { value: number | null }) {
    if (value === null) {
        return null;
    }

    const up = value >= 0;

    return (
        <span
            className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium tabular-nums ${
                up
                    ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400'
                    : 'bg-destructive/10 text-destructive'
            }`}
        >
            {up ? (
                <TrendingUp className="size-3" />
            ) : (
                <TrendingDown className="size-3" />
            )}
            {up ? '+' : ''}
            {value.toFixed(1)}%
        </span>
    );
}

export default function AdminProfitAndLossPage({
    report,
    zones,
    filters,
}: {
    report: PnlReport;
    zones: ZoneOption[];
    filters: { date_from: string; date_to: string; zone_id: string };
}) {
    const [dateRange, setDateRange] = useState({
        from: filters.date_from,
        to: filters.date_to,
    });
    const [zoneId, setZoneId] = useState(filters.zone_id || 'all');
    const [loading, setLoading] = useState(false);
    const { t } = useTranslation(['admin', 'common']);

    const zoneColumns = useMemo(
        () => createPnlZoneColumns(report.currency),
        [report.currency],
    );

    function applyFilters(next: { from?: string; to?: string; zone?: string }) {
        const date_from = next.from ?? dateRange.from;
        const date_to = next.to ?? dateRange.to;
        const zone = next.zone ?? zoneId;

        router.get(
            '/admin/finance/report',
            {
                date_from: date_from || undefined,
                date_to: date_to || undefined,
                zone_id: zone && zone !== 'all' ? zone : undefined,
            },
            {
                preserveState: true,
                replace: true,
                onStart: () => setLoading(true),
                onFinish: () => setLoading(false),
            },
        );
    }

    const exportUrl = `/admin/finance/report/export?date_from=${encodeURIComponent(dateRange.from)}&date_to=${encodeURIComponent(dateRange.to)}&zone_id=${encodeURIComponent(zoneId)}`;
    const pdfUrl = `/admin/finance/report/pdf?date_from=${encodeURIComponent(dateRange.from)}&date_to=${encodeURIComponent(dateRange.to)}&zone_id=${encodeURIComponent(zoneId)}`;
    const { summary, comparison } = report;
    const isProfitable = summary.net_profit >= 0;

    return (
        <>
            <Head title={t('admin:finance.title')} />

            <div className="max-w-8xl mx-auto flex w-full flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-col gap-4 border-b border-border pb-5 lg:flex-row lg:items-end lg:justify-between print:border-none">
                    <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                            <h1 className="text-2xl font-semibold tracking-tight">
                                {t('admin:finance.title')}
                            </h1>
                            <Badge
                                variant="secondary"
                                className="gap-1 text-[11px] font-normal tabular-nums"
                            >
                                <Calendar className="size-3" />
                                vs {comparison.prev_from} – {comparison.prev_to}
                            </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                            {t('admin:finance.subtitle')}
                        </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 print:hidden">
                        <AppDateRangePicker
                            value={dateRange}
                            onChange={(next) => {
                                setDateRange(next);
                                applyFilters({ from: next.from, to: next.to });
                            }}
                            containerClassName="w-60"
                        />
                        <AppSelect
                            containerClassName="w-40"
                            value={zoneId}
                            onValueChange={(value) => {
                                setZoneId(value);
                                applyFilters({ zone: value });
                            }}
                            placeholder="All zones"
                            options={[
                                { value: 'all', label: 'All zones' },
                                ...zones.map((z) => ({
                                    value: String(z.id),
                                    label: z.name,
                                })),
                            ]}
                        />
                        <AppButton variant="outline" size="sm" asChild>
                            <a href={exportUrl}>
                                <Download className="mr-1.5 size-4" />
                                {t('common:export_csv')}
                            </a>
                        </AppButton>
                        <AppButton variant="outline" size="sm" asChild>
                            <a href={pdfUrl} target="_blank" rel="noreferrer">
                                <Printer className="mr-1.5 size-4" />
                                {t('common:print_pdf')}
                            </a>
                        </AppButton>
                    </div>
                </div>

                {loading ? (
                    <div className="flex flex-col gap-6">
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                            {Array.from({ length: 4 }).map((_, idx) => (
                                <Card key={idx} className="border-border/80">
                                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                                        <Skeleton className="h-3.5 w-28" />
                                        <Skeleton className="size-8 rounded-md" />
                                    </CardHeader>
                                    <CardContent className="space-y-2">
                                        <Skeleton className="h-7 w-32" />
                                        <Skeleton className="h-3 w-24" />
                                    </CardContent>
                                </Card>
                            ))}
                        </div>

                        <div className="grid gap-6 lg:grid-cols-12">
                            <Card className="lg:col-span-8">
                                <CardHeader className="border-b border-border/60 pb-4">
                                    <Skeleton className="h-4 w-52" />
                                    <Skeleton className="h-3 w-72" />
                                </CardHeader>
                                <CardContent className="pt-5">
                                    <Skeleton className="h-72 w-full rounded-lg" />
                                </CardContent>
                            </Card>
                            <Card className="lg:col-span-4">
                                <CardHeader className="border-b border-border/60 pb-4">
                                    <Skeleton className="h-4 w-36" />
                                    <Skeleton className="h-3 w-48" />
                                </CardHeader>
                                <CardContent className="space-y-3 pt-5">
                                    <Skeleton className="h-44 w-full rounded-lg" />
                                    <Skeleton className="h-3 w-full" />
                                    <Skeleton className="h-3 w-full" />
                                    <Skeleton className="h-3 w-4/5" />
                                </CardContent>
                            </Card>
                        </div>

                        <div className="grid gap-6 lg:grid-cols-12">
                            <Card className="lg:col-span-5">
                                <CardHeader className="pb-3">
                                    <Skeleton className="h-4 w-44" />
                                </CardHeader>
                                <CardContent className="space-y-3">
                                    {Array.from({ length: 8 }).map((_, idx) => (
                                        <div
                                            key={idx}
                                            className="flex items-center justify-between"
                                        >
                                            <Skeleton className="h-3.5 w-36" />
                                            <Skeleton className="h-3.5 w-20" />
                                        </div>
                                    ))}
                                </CardContent>
                            </Card>
                            <Card className="lg:col-span-7">
                                <CardHeader className="border-b border-border/60 pb-4">
                                    <Skeleton className="h-4 w-36" />
                                    <Skeleton className="h-3 w-56" />
                                </CardHeader>
                                <CardContent className="space-y-3 pt-4">
                                    {Array.from({ length: 5 }).map((_, idx) => (
                                        <Skeleton
                                            key={idx}
                                            className="h-9 w-full"
                                        />
                                    ))}
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                ) : (
                    <>
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                            <Card className="border-border/80">
                                <CardHeader className="flex flex-row items-center justify-between pb-2">
                                    <CardTitle className="text-xs font-medium text-muted-foreground">
                                        Gross Collected (GMV)
                                    </CardTitle>
                                    <span className="flex size-8 items-center justify-center rounded-md bg-sky-50 text-sky-600 dark:bg-sky-950/40 dark:text-sky-400">
                                        <Banknote className="size-4" />
                                    </span>
                                </CardHeader>
                                <CardContent className="space-y-1">
                                    <p className="text-2xl font-semibold tracking-tight tabular-nums">
                                        {summary.gross_collected_formatted}
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                        Bookings &amp; service packs
                                    </p>
                                </CardContent>
                            </Card>

                            <Card className="border-border/80">
                                <CardHeader className="flex flex-row items-center justify-between pb-2">
                                    <CardTitle className="text-xs font-medium text-muted-foreground">
                                        Net Revenue
                                    </CardTitle>
                                    <span className="flex size-8 items-center justify-center rounded-md bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400">
                                        <TrendingUp className="size-4" />
                                    </span>
                                </CardHeader>
                                <CardContent className="space-y-1.5">
                                    <p className="text-2xl font-semibold tracking-tight tabular-nums">
                                        {summary.net_revenue_formatted}
                                    </p>
                                    <div className="flex items-center gap-2">
                                        <ChangeBadge
                                            value={
                                                comparison.net_revenue_change_pct
                                            }
                                        />
                                        <span className="text-xs text-muted-foreground">
                                            After tax &amp; refunds
                                        </span>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card className="border-border/80">
                                <CardHeader className="flex flex-row items-center justify-between pb-2">
                                    <CardTitle className="text-xs font-medium text-muted-foreground">
                                        Total Costs
                                    </CardTitle>
                                    <span className="flex size-8 items-center justify-center rounded-md bg-red-50 text-red-600 dark:bg-red-950/40 dark:text-red-400">
                                        <Wallet className="size-4" />
                                    </span>
                                </CardHeader>
                                <CardContent className="space-y-1.5">
                                    <p className="text-2xl font-semibold tracking-tight text-destructive tabular-nums">
                                        {summary.total_cost_formatted}
                                    </p>
                                    <div className="flex items-center gap-2">
                                        <ChangeBadge
                                            value={
                                                comparison.total_cost_change_pct
                                            }
                                        />
                                        <span className="text-xs text-muted-foreground">
                                            Worker &amp; promo spend
                                        </span>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card
                                className={
                                    isProfitable
                                        ? 'border-emerald-200/70 bg-emerald-50/30 dark:border-emerald-900/50 dark:bg-emerald-950/10'
                                        : 'border-destructive/30 bg-destructive/5'
                                }
                            >
                                <CardHeader className="flex flex-row items-center justify-between pb-2">
                                    <CardTitle className="text-xs font-medium text-muted-foreground">
                                        Net Profit / (Loss)
                                    </CardTitle>
                                    <span
                                        className={`flex size-8 items-center justify-center rounded-md ${
                                            isProfitable
                                                ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400'
                                                : 'bg-destructive/15 text-destructive'
                                        }`}
                                    >
                                        <PiggyBank className="size-4" />
                                    </span>
                                </CardHeader>
                                <CardContent className="space-y-1.5">
                                    <p
                                        className={`text-2xl font-semibold tracking-tight tabular-nums ${
                                            isProfitable
                                                ? 'text-emerald-600 dark:text-emerald-400'
                                                : 'text-destructive'
                                        }`}
                                    >
                                        {summary.net_profit_formatted}
                                    </p>
                                    <div className="flex items-center gap-2">
                                        <ChangeBadge
                                            value={
                                                comparison.net_profit_change_pct
                                            }
                                        />
                                        <span className="text-xs font-medium text-muted-foreground tabular-nums">
                                            {summary.margin_percent}% margin
                                        </span>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        <PnlCharts
                            dailySeries={report.daily_series}
                            summary={summary}
                            currency={report.currency}
                        />

                        <div className="grid gap-6 lg:grid-cols-12">
                            <div className="lg:col-span-5">
                                <PnlStatementCard
                                    summary={summary}
                                    currency={report.currency}
                                />
                            </div>
                            <div className="lg:col-span-7">
                                <Card className="h-full">
                                    <CardHeader className="flex flex-row items-start justify-between gap-2 border-b border-border/60 pb-4">
                                        <div className="space-y-1">
                                            <CardTitle className="flex items-center gap-2 text-base">
                                                <MapPin className="size-4 text-muted-foreground" />
                                                Zone Breakdown
                                            </CardTitle>
                                            <CardDescription>
                                                Revenue, worker costs, and
                                                margin by service zone.
                                            </CardDescription>
                                        </div>
                                        <Badge
                                            variant="secondary"
                                            className="text-xs"
                                        >
                                            {report.breakdown_by_zone.length}{' '}
                                            zones
                                        </Badge>
                                    </CardHeader>
                                    <CardContent className="pt-4">
                                        <AppDataTable
                                            columns={zoneColumns}
                                            data={report.breakdown_by_zone}
                                            emptyMessage="No zone data for selected period."
                                        />
                                    </CardContent>
                                </Card>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </>
    );
}
