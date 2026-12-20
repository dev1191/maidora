import { Line, LineChart, CartesianGrid, XAxis, YAxis, Legend } from 'recharts';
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

export type WorkerAvailabilityTrendPoint = {
    date: string;
    online: number;
    busy: number;
};

const chartConfig = {
    online: {
        label: 'Online',
        color: 'var(--color-success)',
    },
    busy: {
        label: 'Busy',
        color: 'var(--color-error)',
    },
} satisfies ChartConfig;

export function WorkerAvailabilityTrendChart({
    data,
    days = 7,
}: {
    data: WorkerAvailabilityTrendPoint[];
    days?: number;
}) {
    const totalOnline = data.reduce((sum, item) => sum + item.online, 0);
    const totalBusy = data.reduce((sum, item) => sum + item.busy, 0);

    return (
        <Card>
            <CardHeader className="flex flex-row items-start justify-between gap-4">
                <div className="space-y-1">
                    <CardTitle className="text-base">
                        Worker Availability Trend
                    </CardTitle>
                    <CardDescription>
                        Workers going online or busy over the past {days} days.
                    </CardDescription>
                </div>
                <div className="space-y-1 text-right">
                    <div>
                        <p className="text-xs text-muted-foreground">
                            {days}d online
                        </p>
                        <p className="text-lg font-semibold text-foreground tabular-nums">
                            {totalOnline}
                        </p>
                    </div>
                    <div>
                        <p className="text-xs text-muted-foreground">
                            {days}d busy
                        </p>
                        <p className="text-lg font-semibold text-foreground tabular-nums">
                            {totalBusy}
                        </p>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <ChartContainer
                    config={chartConfig}
                    className="h-[240px] w-full"
                >
                    <LineChart data={data} accessibilityLayer>
                        <defs>
                            <linearGradient
                                id="fillOnline"
                                x1="0"
                                y1="0"
                                x2="0"
                                y2="1"
                            >
                                <stop
                                    offset="5%"
                                    stopColor="var(--color-success)"
                                    stopOpacity={0.35}
                                />
                                <stop
                                    offset="95%"
                                    stopColor="var(--color-success)"
                                    stopOpacity={0.02}
                                />
                            </linearGradient>
                            <linearGradient
                                id="fillBusy"
                                x1="0"
                                y1="0"
                                x2="0"
                                y2="1"
                            >
                                <stop
                                    offset="5%"
                                    stopColor="var(--color-error)"
                                    stopOpacity={0.35}
                                />
                                <stop
                                    offset="95%"
                                    stopColor="var(--color-error)"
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
                        <Legend />
                        <ChartTooltip
                            cursor={false}
                            content={<ChartTooltipContent />}
                        />
                        <Line
                            type="monotone"
                            dataKey="online"
                            fill="url(#fillOnline)"
                            stroke="var(--color-success)"
                            strokeWidth={2}
                            dot={{ fill: 'var(--color-success)' }}
                        />
                        <Line
                            type="monotone"
                            dataKey="busy"
                            fill="url(#fillBusy)"
                            stroke="var(--color-error)"
                            strokeWidth={2}
                            dot={{ fill: 'var(--color-error)' }}
                        />
                    </LineChart>
                </ChartContainer>
            </CardContent>
        </Card>
    );
}
