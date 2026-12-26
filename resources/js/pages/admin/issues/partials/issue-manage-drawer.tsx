import { useForm } from '@inertiajs/react';
import { ShieldAlert } from 'lucide-react';
import { useEffect } from 'react';
import { AppButton } from '@/components/app-button';
import { AppDrawer } from '@/components/app-drawer';
import { AppSelect } from '@/components/app-select';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { resolve } from '@/routes/admin/issues';
import { reply } from '@/routes/admin/support-tickets';
import type { IssueRow } from './issue-types';

export function IssueManageDrawer({
    issue,
    statuses,
    recentRefunds,
    recentPayouts,
    onClose,
}: {
    issue: IssueRow | null;
    statuses: string[];
    recentRefunds: { id: number; refund_reference: string }[];
    recentPayouts: { id: number; payout_number: string }[];
    onClose: () => void;
}) {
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

    useEffect(() => {
        if (!issue) {
            return;
        }
        replyForm.reset();
        resolveForm.setData({
            status: issue.status,
            resolution_notes: issue.resolution_notes ?? '',
            refund_id: issue.refund ? String(issue.refund.id) : '',
            payout_id: issue.payout ? String(issue.payout.id) : '',
            hold_payout: issue.hold_payout,
        });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [issue?.id]);

    return (
        <AppDrawer
            open={issue !== null}
            onOpenChange={(open) => {
                if (!open) {
                    onClose();
                }
            }}
            title={issue?.issue_number ?? 'Issue'}
            description={issue?.title}
            className="sm:max-w-xl"
        >
            {issue && (
                <div className="space-y-6">
                    <div className="rounded-lg border border-border bg-muted/30 p-3 text-sm">
                        <p className="font-medium">
                            Booking: {issue.booking_number ?? '—'} · Worker:{' '}
                            {issue.worker_name ?? 'Unassigned'}
                        </p>
                        <p className="mt-1 text-muted-foreground">
                            {issue.description}
                        </p>
                    </div>

                    {issue.ticket && (
                        <div className="space-y-3">
                            <h3 className="text-sm font-semibold">
                                Ticket {issue.ticket.ticket_number}
                            </h3>
                            <div className="max-h-60 space-y-2 overflow-y-auto rounded-lg border border-border p-3">
                                {issue.ticket.messages.map((msg) => (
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
                                    if (!issue.ticket) {
                                        return;
                                    }
                                    replyForm.post(reply.url(issue.ticket.id), {
                                        preserveScroll: true,
                                        onSuccess: () => replyForm.reset(),
                                    });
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
                                                replyForm.data.is_internal_note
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
                                        loading={replyForm.processing}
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
                            resolveForm.post(resolve.url(issue.id), {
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
                            loading={resolveForm.processing}
                        >
                            Update Issue
                        </AppButton>
                    </form>
                </div>
            )}
        </AppDrawer>
    );
}
