import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from 'recharts';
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
    ChartTooltip,
    ChartTooltipContent,
} from '@/components/ui/chart';

export type BookingTrendPoint = {
    date: string;
    bookings: number;
    revenue: number;
};

const chartConfig = {
    bookings: {
        label: 'Bookings',
        color: 'var(--primary)',
    },
    revenue: {
        label: 'Revenue',
        color: 'var(--secondary)',
    },
} satisfies ChartConfig;

export function BookingsTrendChart({
    data,
    days = 7,
    currency = 'INR',
}: {
    data: BookingTrendPoint[];
    days?: number;
    currency?: string;
}) {
    const totalBookings = data.reduce((sum, item) => sum + item.bookings, 0);
    const totalRevenue = data.reduce((sum, item) => sum + item.revenue, 0);

    const formattedRevenue = (() => {
        try {
            return new Intl.NumberFormat('en-IN', {
                style: 'currency',
                currency,
                maximumFractionDigits: 2,
            }).format(totalRevenue);
        } catch {
            return `${currency} ${totalRevenue.toLocaleString()}`;
        }
    })();

    return (
        <Card>
            <CardHeader className="flex flex-row items-start justify-between gap-4">
                <div className="space-y-1">
                    <CardTitle className="text-base">
                        {days}-Day Bookings Trend
                    </CardTitle>
                    <CardDescription>
                        Daily booking volume and revenue over the past {days}{' '}
                        days.
                    </CardDescription>
                </div>
                <div className="space-y-1 text-right">
                    <div>
                        <p className="text-xs text-muted-foreground">
                            {days}d total
                        </p>
                        <p className="text-lg font-semibold text-foreground tabular-nums">
                            {totalBookings}
                        </p>
                    </div>
                    <div>
                        <p className="text-xs text-muted-foreground">
                            {days}d revenue
                        </p>
                        <p className="text-lg font-semibold text-foreground tabular-nums">
                            {formattedRevenue}
                        </p>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <ChartContainer
                    config={chartConfig}
                    className="h-[240px] w-full"
                >
                    <AreaChart data={data} accessibilityLayer>
                        <defs>
                            <linearGradient
                                id="fillBookings"
                                x1="0"
                                y1="0"
                                x2="0"
                                y2="1"
                            >
                                <stop
                                    offset="5%"
                                    stopColor="var(--color-bookings)"
                                    stopOpacity={0.35}
                                />
                                <stop
                                    offset="95%"
                                    stopColor="var(--color-bookings)"
                                    stopOpacity={0.02}
                                />
                            </linearGradient>
                            <linearGradient
                                id="fillRevenue"
                                x1="0"
                                y1="0"
                                x2="0"
                                y2="1"
                            >
                                <stop
                                    offset="5%"
                                    stopColor="var(--color-revenue)"
                                    stopOpacity={0.35}
                                />
                                <stop
                                    offset="95%"
                                    stopColor="var(--color-revenue)"
                                    stopOpacity={0.02}
                                />
                            </linearGradient>
                        </defs>
                        <CartesianGrid vertical={false} />
                        <XAxis
                            dataKey="date"
                            tickLine={false}
                            tickMargin={10}
                            axisLine={false}
                        />
                        <YAxis
                            allowDecimals={false}
                            tickLine={false}
                            axisLine={false}
                            width={30}
                        />
                        <ChartTooltip
                            cursor={false}
                            content={<ChartTooltipContent />}
                        />
                        <Area
                            type="monotone"
                            dataKey="bookings"
                            fill="url(#fillBookings)"
                            stroke="var(--color-bookings)"
                            strokeWidth={2}
                        />
                        <Area
                            type="monotone"
                            dataKey="revenue"
                            fill="url(#fillRevenue)"
                            stroke="var(--color-revenue)"
                            strokeWidth={2}
                            dot={{ fill: 'var(--color-revenue)' }}
                        />
                    </AreaChart>
                </ChartContainer>
            </CardContent>
        </Card>
    );
}
