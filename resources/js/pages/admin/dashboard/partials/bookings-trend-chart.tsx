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
} satisfies ChartConfig;

export function BookingsTrendChart({ data }: { data: BookingTrendPoint[] }) {
    const totalBookings = data.reduce((sum, item) => sum + item.bookings, 0);

    return (
        <Card>
            <CardHeader className="flex flex-row items-start justify-between gap-4">
                <div className="space-y-1">
                    <CardTitle className="text-base">
                        7-Day Bookings Trend
                    </CardTitle>
                    <CardDescription>
                        Daily booking volume over the past week.
                    </CardDescription>
                </div>
                <div className="text-right">
                    <p className="text-xs text-muted-foreground">7d total</p>
                    <p className="text-lg font-semibold text-foreground tabular-nums">
                        {totalBookings}
                    </p>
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
                            dataKey="bookings"
                            type="monotone"
                            fill="url(#fillBookings)"
                            stroke="var(--color-bookings)"
                            strokeWidth={2}
                        />
                    </AreaChart>
                </ChartContainer>
            </CardContent>
        </Card>
    );
}
