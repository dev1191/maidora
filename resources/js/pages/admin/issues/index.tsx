import { Head, router, useForm } from '@inertiajs/react';
import { MessageSquare, ShieldAlert } from 'lucide-react';
import { useMemo, useState } from 'react';
import { StatusBadge } from '@/components/admin/status-badge';
import { AppButton } from '@/components/app-button';
import {
    AppDataTable,
    type AppDataTableColumnDef,
    DataTableColumnHeader,
} from '@/components/app-datatable';
import { AppDrawer } from '@/components/app-drawer';
import { AppSelect } from '@/components/app-select';
import type { PaginatedResponse } from '@/components/tables/data-table-pagination';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { index, resolve } from '@/routes/admin/issues';
import { reply } from '@/routes/admin/support-tickets';

type TicketMessageRow = {
    id: number;
    sender_name: string;
    sender_role: string;
    body: string;
    is_internal_note: boolean;
    created_at_formatted: string | null;
};

type IssueRow = {
    id: number;
    issue_number: string;
    booking_id: number;
    booking_number: string | null;
    reporter_name: string;
    worker_name: string | null;
    category: string;
    severity: string;
    status: string;
    title: string;
    description: string;
    hold_payout: boolean;
    refund: { id: number; refund_reference: string; status: string } | null;
    payout: { id: number; payout_number: string; status: string } | null;
    resolution_notes: string | null;
    created_at_formatted: string | null;
    ticket: {
        id: number;
        ticket_number: string;
        status: string;
        messages: TicketMessageRow[];
    } | null;
};

export default function AdminIssuesIndex({
    issues,
    statusFilter,
    statuses,
    recentRefunds,
    recentPayouts,
}: {
    issues: PaginatedResponse<IssueRow>;
    statusFilter: string;
    statuses: string[];
    recentRefunds: { id: number; refund_reference: string }[];
    recentPayouts: { id: number; payout_number: string }[];
}) {
    const [activeIssue, setActiveIssue] = useState<IssueRow | null>(null);

    const replyForm = useForm({
        body: '',
        is_internal_note: false,
    });

    const resolveForm = useForm({
        status: 'investigating',
        resolution_notes: '',
        refund_id: '',
        payout_id: '',
        hold_payout: false,
    });

    function openIssue(issue: IssueRow) {
        setActiveIssue(issue);
        replyForm.reset();
        resolveForm.setData({
            status: issue.status,
            resolution_notes: issue.resolution_notes ?? '',
            refund_id: issue.refund ? String(issue.refund.id) : '',
            payout_id: issue.payout ? String(issue.payout.id) : '',
            hold_payout: issue.hold_payout,
        });
    }

    const columns = useMemo<AppDataTableColumnDef<IssueRow>[]>(
        () => [
            {
                accessorKey: 'issue_number',
                header: ({ column }) => (
                    <DataTableColumnHeader column={column} title="Issue #" />
                ),
                cell: ({ row }) => (
                    <div>
                        <p className="font-mono text-xs font-medium">
                            {row.original.issue_number}
                        </p>
                        <p className="text-xs text-muted-foreground">
                            {row.original.booking_number ?? '—'}
                        </p>
                    </div>
                ),
            },
            {
                accessorKey: 'title',
                header: 'Incident',
                cell: ({ row }) => (
                    <div>
                        <p className="font-medium">{row.original.title}</p>
                        <p className="text-xs text-muted-foreground">
                            {row.original.category} ·{' '}
                            {row.original.reporter_name}
                        </p>
                    </div>
                ),
            },
            {
                accessorKey: 'severity',
                header: ({ column }) => (
                    <DataTableColumnHeader column={column} title="Severity" />
                ),
                cell: ({ row }) => (
                    <Badge variant="outline">{row.original.severity}</Badge>
                ),
            },
            {
                accessorKey: 'status',
                header: ({ column }) => (
                    <DataTableColumnHeader column={column} title="Status" />
                ),
                cell: ({ row }) => <StatusBadge status={row.original.status} />,
            },
            {
                id: 'actions',
                enableSorting: false,
                enableHiding: false,
                header: () => <div className="text-right">Action</div>,
                cell: ({ row }) => (
                    <div className="text-right">
                        <Button
                            size="sm"
                            variant="outline"
                            onClick={() => openIssue(row.original)}
                        >
                            <MessageSquare className="mr-1.5 size-3.5" />
                            Manage
                        </Button>
                    </div>
                ),
            },
        ],
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [],
    );

    const syncedIssue = activeIssue
        ? (issues.data.find((i) => i.id === activeIssue.id) ?? activeIssue)
        : null;

    return (
        <>
            <Head title="Issues & Support" />

            <div className="max-w-8xl mx-auto flex w-full flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
                    <div className="space-y-1">
                        <h1 className="text-2xl font-semibold tracking-tight">
                            Issues & Support Tickets
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Investigate booking incidents, post public replies
                            or internal staff notes, and link refunds or payout
                            holds.
                        </p>
                    </div>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Incident Queue</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <AppDataTable
                            columns={columns}
                            data={issues.data}
                            paginated={issues}
                            showColumnToggle
                            emptyMessage="No booking issues reported."
                            toolbar={
                                <select
                                    className="h-9 rounded-md border border-input bg-background px-3 text-sm"
                                    value={statusFilter}
                                    onChange={(e) =>
                                        router.get(
                                            index.url({
                                                query: {
                                                    status: e.target.value,
                                                },
                                            }),
                                        )
                                    }
                                >
                                    <option value="all">All statuses</option>
                                    {statuses.map((s) => (
                                        <option key={s} value={s}>
                                            {s}
                                        </option>
                                    ))}
                                </select>
                            }
                        />
                    </CardContent>
                </Card>
            </div>

            <AppDrawer
                open={syncedIssue !== null}
                onOpenChange={(open) => {
                    if (!open) {
                        setActiveIssue(null);
                    }
                }}
                title={syncedIssue?.issue_number ?? 'Issue'}
                description={syncedIssue?.title}
                className="sm:max-w-xl"
            >
                {syncedIssue && (
                    <div className="space-y-6">
                        <div className="rounded-lg border border-border bg-muted/30 p-3 text-sm">
                            <p className="font-medium">
                                Booking: {syncedIssue.booking_number ?? '—'} ·
                                Worker:{' '}
                                {syncedIssue.worker_name ?? 'Unassigned'}
                            </p>
                            <p className="mt-1 text-muted-foreground">
                                {syncedIssue.description}
                            </p>
                        </div>

                        {syncedIssue.ticket && (
                            <div className="space-y-3">
                                <h3 className="text-sm font-semibold">
                                    Ticket {syncedIssue.ticket.ticket_number}
                                </h3>
                                <div className="max-h-60 space-y-2 overflow-y-auto rounded-lg border border-border p-3">
                                    {syncedIssue.ticket.messages.map((msg) => (
                                        <div
                                            key={msg.id}
                                            className={
                                                msg.is_internal_note
                                                    ? 'rounded-md border border-amber-500/40 bg-amber-500/10 p-2.5 text-xs'
                                                    : 'rounded-md border border-border bg-card p-2.5 text-xs'
                                            }
                                        >
                                            <div className="flex items-center justify-between gap-2 font-medium">
                                                <span>
                                                    {msg.sender_name} (
                                                    {msg.sender_role})
                                                </span>
                                                {msg.is_internal_note && (
                                                    <Badge variant="outline">
                                                        Internal Note
                                                    </Badge>
                                                )}
                                            </div>
                                            <p className="mt-1 whitespace-pre-wrap">
                                                {msg.body}
                                            </p>
                                        </div>
                                    ))}
                                </div>

                                <form
                                    onSubmit={(e) => {
                                        e.preventDefault();
                                        if (!syncedIssue.ticket) {
                                            return;
                                        }
                                        replyForm.post(
                                            reply.url(syncedIssue.ticket.id),
                                            {
                                                preserveScroll: true,
                                                onSuccess: () =>
                                                    replyForm.reset(),
                                            },
                                        );
                                    }}
                                    className="space-y-3"
                                >
                                    <Textarea
                                        rows={3}
                                        placeholder="Write a reply or internal staff note..."
                                        value={replyForm.data.body}
                                        onChange={(e) =>
                                            replyForm.setData(
                                                'body',
                                                e.target.value,
                                            )
                                        }
                                        required
                                    />
                                    <div className="flex items-center justify-between gap-3">
                                        <label className="flex items-center gap-2 text-xs">
                                            <Checkbox
                                                checked={
                                                    replyForm.data
                                                        .is_internal_note
                                                }
                                                onCheckedChange={(checked) =>
                                                    replyForm.setData(
                                                        'is_internal_note',
                                                        Boolean(checked),
                                                    )
                                                }
                                            />
                                            <span>
                                                Internal staff note (hidden from
                                                customer/worker)
                                            </span>
                                        </label>
                                        <AppButton
                                            type="submit"
                                            size="sm"
                                            disabled={replyForm.processing}
                                        >
                                            Send
                                        </AppButton>
                                    </div>
                                </form>
                            </div>
                        )}

                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                resolveForm.post(resolve.url(syncedIssue.id), {
                                    preserveScroll: true,
                                });
                            }}
                            className="space-y-4 border-t border-border pt-4"
                        >
                            <div className="flex items-center gap-2 text-sm font-semibold">
                                <ShieldAlert className="size-4" />
                                <span>Resolution & Financial Linkage</span>
                            </div>

                            <AppSelect
                                label="Issue Status"
                                value={resolveForm.data.status}
                                onValueChange={(val) =>
                                    resolveForm.setData('status', val)
                                }
                                options={statuses.map((s) => ({
                                    label: s,
                                    value: s,
                                }))}
                            />

                            <div className="grid gap-3 sm:grid-cols-2">
                                <AppSelect
                                    label="Linked Refund"
                                    placeholder="None"
                                    value={resolveForm.data.refund_id}
                                    onValueChange={(val) =>
                                        resolveForm.setData('refund_id', val)
                                    }
                                    options={recentRefunds.map((r) => ({
                                        label: r.refund_reference,
                                        value: String(r.id),
                                    }))}
                                />
                                <AppSelect
                                    label="Linked Payout"
                                    placeholder="None"
                                    value={resolveForm.data.payout_id}
                                    onValueChange={(val) =>
                                        resolveForm.setData('payout_id', val)
                                    }
                                    options={recentPayouts.map((p) => ({
                                        label: p.payout_number,
                                        value: String(p.id),
                                    }))}
                                />
                            </div>

                            <label className="flex items-center gap-2 text-sm">
                                <Checkbox
                                    checked={resolveForm.data.hold_payout}
                                    onCheckedChange={(checked) =>
                                        resolveForm.setData(
                                            'hold_payout',
                                            Boolean(checked),
                                        )
                                    }
                                />
                                <span>Place linked payout on hold</span>
                            </label>

                            <div className="grid gap-2">
                                <Label htmlFor="resolution_notes">
                                    Resolution Notes
                                </Label>
                                <Textarea
                                    id="resolution_notes"
                                    rows={2}
                                    value={resolveForm.data.resolution_notes}
                                    onChange={(e) =>
                                        resolveForm.setData(
                                            'resolution_notes',
                                            e.target.value,
                                        )
                                    }
                                />
                            </div>

                            <AppButton
                                type="submit"
                                disabled={resolveForm.processing}
                            >
                                Update Issue
                            </AppButton>
                        </form>
                    </div>
                )}
            </AppDrawer>
        </>
    );
}
