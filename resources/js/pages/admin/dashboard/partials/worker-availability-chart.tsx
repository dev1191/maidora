import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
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

type Props = {
    online: number;
    idle: number;
    busy: number;
};

const chartConfig = {
    count: {
        label: 'Workers',
        color: 'var(--primary)',
    },
} satisfies ChartConfig;

export function WorkerAvailabilityChart({ online, idle, busy }: Props) {
    const data = [
        { status: 'Online', count: online },
        { status: 'Idle', count: idle },
        { status: 'Busy', count: busy },
    ];

    return (
        <Card>
            <CardHeader className="flex flex-row items-start justify-between gap-4">
                <div className="space-y-1">
                    <CardTitle className="text-base">
                        Worker Availability
                    </CardTitle>
                    <CardDescription>
                        Live distribution of online, idle, and busy workers.
                    </CardDescription>
                </div>
                <div className="text-right">
                    <p className="text-xs text-muted-foreground">Online now</p>
                    <p className="text-lg font-semibold text-foreground tabular-nums">
                        {online}
                    </p>
                </div>
            </CardHeader>
            <CardContent>
                <ChartContainer
                    config={chartConfig}
                    className="h-[240px] w-full"
                >
                    <BarChart
                        data={data}
                        layout="vertical"
                        margin={{ left: 8, right: 16 }}
                        accessibilityLayer
                    >
                        <CartesianGrid horizontal={false} />
                        <XAxis type="number" allowDecimals={false} hide />
                        <YAxis
                            dataKey="status"
                            type="category"
                            tickLine={false}
                            axisLine={false}
                            width={56}
                        />
                        <ChartTooltip
                            cursor={false}
                            content={<ChartTooltipContent />}
                        />
                        <Bar
                            dataKey="count"
                            fill="var(--color-count)"
                            radius={6}
                            barSize={28}
                        />
                    </BarChart>
                </ChartContainer>
            </CardContent>
        </Card>
    );
}
