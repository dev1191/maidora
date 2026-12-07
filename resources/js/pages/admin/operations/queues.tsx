import { Head, Link, router } from '@inertiajs/react';
import {
    AlertTriangle,
    CheckCircle2,
    Clock,
    CreditCard,
    ShieldCheck,
    Users,
} from 'lucide-react';
import { AppButton } from '@/components/app-button';
import { StatusBadge } from '@/components/admin/status-badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type Props = {
    sla: {
        dispatch_searching_alert_minutes: number;
        ticket_normal_response_minutes: number;
    };
    queues: {
        dispatch: Array<{
            id: number;
            booking_number: string;
            status: string;
            created_at: string;
        }>;
        support: Array<{
            id: number;
            ticket_number: string;
            subject: string;
            priority: string;
            status: string;
            assigned_to: number | null;
            assignee?: { id: number; name: string } | null;
        }>;
        verification: Array<{
            id: number;
            worker_code: string;
            display_name: string;
            approval_status: string;
        }>;
        finance: Array<{
            id: number;
            booking_id: number;
            amount: number;
            status: string;
        }>;
    };
    overdue_tickets_count: number;
    agent_workload: Array<{
        id: number;
        name: string;
        email: string;
        open_cases_count: number;
    }>;
    sos_alerts?: Array<{
        id: number;
        worker_name: string;
        worker_code: string;
        booking_id: number | null;
        notes: string | null;
        created_at: string;
    }>;
};

export default function OperationsQueuesPage({
    sla,
    queues,
    overdue_tickets_count,
    agent_workload,
    sos_alerts = [],
}: Props) {
    function claimTicket(ticketId: number) {
        router.post(
            `/admin/tickets/${ticketId}/claim`,
            {},
            { preserveScroll: true },
        );
    }

    function acknowledgeSos(alertId: number) {
        router.post(
            `/admin/operations/sos/${alertId}/acknowledge`,
            {},
            { preserveScroll: true },
        );
    }

    return (
        <>
            <Head title="Operations Queues" />

            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">
                        Operations Queues
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Monitor SLA alerts, claim support tickets, and track
                        agent workload.
                    </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium text-muted-foreground">
                                Dispatch alerts (&gt;
                                {sla.dispatch_searching_alert_minutes}m)
                            </CardTitle>
                            <Clock className="size-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">
                                {queues.dispatch.length}
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium text-muted-foreground">
                                Support queue ({overdue_tickets_count} overdue)
                            </CardTitle>
                            <AlertTriangle className="size-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">
                                {queues.support.length}
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium text-muted-foreground">
                                Pending verifications
                            </CardTitle>
                            <ShieldCheck className="size-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">
                                {queues.verification.length}
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium text-muted-foreground">
                                Failed payments
                            </CardTitle>
                            <CreditCard className="size-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">
                                {queues.finance.length}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div className="grid gap-6 lg:grid-cols-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>
                                SOS Alerts ({sos_alerts.length})
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            {sos_alerts.length === 0 ? (
                                <p className="text-sm text-muted-foreground">
                                    No active SOS alerts.
                                </p>
                            ) : (
                                sos_alerts.map((alert) => (
                                    <div
                                        key={alert.id}
                                        className="flex items-center justify-between gap-3 rounded-lg border border-destructive/40 bg-destructive/5 p-3 text-sm"
                                    >
                                        <div>
                                            <p className="font-medium">
                                                {alert.worker_name} (
                                                {alert.worker_code})
                                            </p>
                                            <p className="text-xs text-muted-foreground">
                                                {alert.notes ??
                                                    'Emergency alert triggered'}
                                            </p>
                                        </div>
                                        <AppButton
                                            size="sm"
                                            variant="destructive"
                                            onClick={() =>
                                                acknowledgeSos(alert.id)
                                            }
                                        >
                                            Acknowledge
                                        </AppButton>
                                    </div>
                                ))
                            )}
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Support Queue</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            {queues.support.length === 0 ? (
                                <p className="text-sm text-muted-foreground">
                                    No open support tickets.
                                </p>
                            ) : (
                                queues.support.map((ticket) => (
                                    <div
                                        key={ticket.id}
                                        className="flex items-center justify-between gap-3 rounded-lg border p-3 text-sm"
                                    >
                                        <div className="min-w-0">
                                            <p className="truncate font-medium">
                                                {ticket.ticket_number} —{' '}
                                                {ticket.subject}
                                            </p>
                                            <p className="text-xs text-muted-foreground">
                                                Owner:{' '}
                                                {ticket.assignee?.name ??
                                                    'Unassigned'}{' '}
                                                · Priority: {ticket.priority}
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <StatusBadge
                                                status={ticket.status}
                                            />
                                            {!ticket.assigned_to && (
                                                <AppButton
                                                    size="sm"
                                                    variant="outline"
                                                    onClick={() =>
                                                        claimTicket(ticket.id)
                                                    }
                                                >
                                                    Claim
                                                </AppButton>
                                            )}
                                        </div>
                                    </div>
                                ))
                            )}
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between">
                            <CardTitle>Agent Workload</CardTitle>
                            <Users className="size-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent className="space-y-3">
                            {agent_workload.length === 0 ? (
                                <p className="text-sm text-muted-foreground">
                                    No active assigned cases.
                                </p>
                            ) : (
                                agent_workload.map((agent) => (
                                    <div
                                        key={agent.id}
                                        className="flex items-center justify-between rounded-lg border p-3 text-sm"
                                    >
                                        <div>
                                            <p className="font-medium">
                                                {agent.name}
                                            </p>
                                            <p className="text-xs text-muted-foreground">
                                                {agent.email}
                                            </p>
                                        </div>
                                        <span className="font-semibold">
                                            {agent.open_cases_count} open
                                        </span>
                                    </div>
                                ))
                            )}
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Dispatch Alerts</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            {queues.dispatch.length === 0 ? (
                                <p className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <CheckCircle2 className="size-4 text-emerald-600" />
                                    All bookings within SLA.
                                </p>
                            ) : (
                                queues.dispatch.map((b) => (
                                    <div
                                        key={b.id}
                                        className="flex items-center justify-between rounded-lg border p-3 text-sm"
                                    >
                                        <span className="font-medium">
                                            {b.booking_number}
                                        </span>
                                        <AppButton
                                            size="sm"
                                            variant="outline"
                                            asChild
                                        >
                                            <Link
                                                href={`/admin/bookings/${b.id}`}
                                            >
                                                Inspect
                                            </Link>
                                        </AppButton>
                                    </div>
                                ))
                            )}
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Pending Worker Verifications</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            {queues.verification.length === 0 ? (
                                <p className="text-sm text-muted-foreground">
                                    No pending worker verifications.
                                </p>
                            ) : (
                                queues.verification.map((w) => (
                                    <div
                                        key={w.id}
                                        className="flex items-center justify-between rounded-lg border p-3 text-sm"
                                    >
                                        <span>
                                            {w.display_name} ({w.worker_code})
                                        </span>
                                        <AppButton
                                            size="sm"
                                            variant="outline"
                                            asChild
                                        >
                                            <Link
                                                href={`/admin/workers/${w.id}`}
                                            >
                                                Review
                                            </Link>
                                        </AppButton>
                                    </div>
                                ))
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </>
    );
}
