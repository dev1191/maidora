import { CheckCircle2, Clock, History, ShieldCheck } from "lucide-react";
import { StatusBadge } from "@/components/admin/status-badge";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    type BookingDetail,
    formatDisplayDateTime,
    humanizeLabel,
} from "./booking-types";

export function BookingTimelineCard({ booking }: { booking: BookingDetail }) {
    const execution = booking.execution;
    const hasExecution =
        execution &&
        (execution.arrival_at || execution.start_at || execution.finish_at);

    return (
        <Card>
            <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base">
                    <History className="h-4 w-4 text-muted-foreground" />
                    Activity &amp; Timeline
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                {hasExecution && execution && (
                    <div className="grid gap-3 sm:grid-cols-3">
                        <div className="rounded-lg border border-border bg-card p-3">
                            <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                                <Clock className="h-3.5 w-3.5" />
                                Arrived
                            </div>
                            <p className="mt-1 text-xs font-medium text-foreground tabular-nums">
                                {formatDisplayDateTime(execution.arrival_at)}
                            </p>
                        </div>
                        <div className="rounded-lg border border-border bg-card p-3">
                            <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                                <CheckCircle2 className="h-3.5 w-3.5" />
                                Started
                            </div>
                            <p className="mt-1 text-xs font-medium text-foreground tabular-nums">
                                {formatDisplayDateTime(execution.start_at)}
                            </p>
                        </div>
                        <div className="rounded-lg border border-border bg-card p-3">
                            <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                                <CheckCircle2 className="h-3.5 w-3.5" />
                                Finished
                            </div>
                            <p className="mt-1 text-xs font-medium text-foreground tabular-nums">
                                {formatDisplayDateTime(execution.finish_at)}
                            </p>
                        </div>
                        {execution.arrival_verification_method && (
                            <div className="flex items-center gap-1.5 sm:col-span-3">
                                <ShieldCheck className="h-3.5 w-3.5 text-muted-foreground" />
                                <span className="text-xs text-muted-foreground">
                                    Verification method:
                                </span>
                                <Badge variant="secondary" className="text-xs">
                                    {humanizeLabel(
                                        execution.arrival_verification_method,
                                    )}
                                </Badge>
                            </div>
                        )}
                    </div>
                )}

                {booking.status_history.length === 0 ? (
                    <p className="text-sm text-muted-foreground">
                        No status transitions recorded yet.
                    </p>
                ) : (
                    <ol className="relative space-y-4 border-l border-border pl-5">
                        {booking.status_history.map((entry) => (
                            <li key={entry.id} className="relative">
                                <span className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-background bg-primary ring-1 ring-border" />
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <StatusBadge status={entry.to_status} />
                                        <span className="text-xs text-muted-foreground">
                                            by{" "}
                                            <span className="font-medium text-foreground">
                                                {humanizeLabel(
                                                    entry.actor_type,
                                                )}
                                            </span>
                                            {entry.reason_code
                                                ? ` · ${humanizeLabel(entry.reason_code)}`
                                                : ""}
                                        </span>
                                    </div>
                                    <span className="text-xs text-muted-foreground tabular-nums">
                                        {entry.created_at}
                                    </span>
                                </div>
                            </li>
                        ))}
                    </ol>
                )}
            </CardContent>
        </Card>
    );
}
