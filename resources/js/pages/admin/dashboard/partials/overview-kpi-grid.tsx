import {
    AlertTriangle,
    CalendarCheck,
    CheckCircle2,
    UserCheck,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export type OverviewMetrics = {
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

export function OverviewKpiGrid({ metrics }: { metrics: OverviewMetrics }) {
    const cards = [
        {
            title: "Bookings Today",
            value: String(metrics.bookingsToday),
            subtitle: `${metrics.searchingCount} searching for worker`,
            icon: CalendarCheck,
        },
        {
            title: "Fulfilment Rate",
            value: `${metrics.fulfilmentRatePercent}%`,
            subtitle: `Median ${metrics.assignmentLatencyMedianSeconds}s · P95 ${metrics.assignmentLatencyP95Seconds}s`,
            icon: CheckCircle2,
        },
        {
            title: "Workers Online",
            value: String(metrics.workersOnlineCount),
            subtitle: `${metrics.workersIdleCount} idle, ${metrics.workersBusyCount} busy`,
            icon: UserCheck,
        },
        {
            title: "Open Issues",
            value: String(metrics.openComplaintsCount),
            subtitle: `${metrics.openContactsCount} unread contacts`,
            icon: AlertTriangle,
        },
    ];

    return (
        <>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {cards.map(({ title, value, subtitle, icon: Icon }) => (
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

            <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-6">
                {Object.entries(metrics.bookingStatusDistribution).map(
                    ([status, count]) => (
                        <Card key={status}>
                            <CardContent className="p-3">
                                <div className="flex items-center justify-between">
                                    <span className="text-xs font-medium text-muted-foreground capitalize">
                                        {status.replaceAll("_", " ")}
                                    </span>
                                    <Badge
                                        variant={
                                            status === "completed"
                                                ? "success"
                                                : status === "cancelled"
                                                  ? "destructive"
                                                  : status === "searching" ||
                                                      status === "pending"
                                                    ? "warning"
                                                    : "secondary"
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
        </>
    );
}
