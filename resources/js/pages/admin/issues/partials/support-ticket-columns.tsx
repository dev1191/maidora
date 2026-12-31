import { MessageSquareDashed, MessageSquareReply } from 'lucide-react';
import { StatusBadge } from '@/components/admin/status-badge';
import { AppAvatar } from '@/components/app-avatar';
import { AppButton } from '@/components/app-button';
import type { AppDataTableColumnDef } from '@/components/app-datatable';
import { Badge } from '@/components/ui/badge';
import type { TicketMessageRow } from './issue-types';

export type SupportTicketRow = {
    id: number;
    ticket_number: string;
    subject: string;
    priority: string;
    status: string;
    assignee_name: string | null;
    assignee_avatar: string | null;
    created_at: string | null;
    messages: TicketMessageRow[];
};

export function createSupportTicketColumns(
    onReply: (ticket: SupportTicketRow) => void,
): AppDataTableColumnDef<SupportTicketRow>[] {
    return [
        {
            accessorKey: 'subject',
            header: 'Ticket',
            cell: ({ row }) => (
                <div className="min-w-0">
                    <p className="font-medium">{row.original.subject}</p>
                    <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                        <span className="font-mono text-[11px] text-muted-foreground">
                            {row.original.ticket_number}
                        </span>
                        <span className="text-xs text-muted-foreground tabular-nums">
                            {row.original.created_at ?? '—'}
                        </span>
                    </div>
                </div>
            ),
        },
        {
            accessorKey: 'priority',
            header: 'Priority',
            cell: ({ row }) => (
                <Badge variant="outline" className="capitalize">
                    {row.original.priority}
                </Badge>
            ),
        },
        {
            accessorKey: 'status',
            header: 'Status',
            cell: ({ row }) => <StatusBadge status={row.original.status} />,
        },
        {
            accessorKey: 'messages',
            header: 'Conversation',
            cell: ({ row }) => {
                const messages = row.original.messages ?? [];
                const last = messages[messages.length - 1];

                if (!last) {
                    return (
                        <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                            <MessageSquareDashed className="size-4 shrink-0" />
                            No replies yet
                        </span>
                    );
                }

                return (
                    <div className="flex max-w-sm min-w-0 items-start gap-2.5">
                        <AppAvatar
                            src={last.sender_avatar}
                            name={last.sender_name}
                            size="sm"
                            className="shrink-0"
                        />
                        <div className="min-w-0">
                            <p className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs">
                                <span className="font-semibold">
                                    {last.sender_name}
                                </span>
                                <Badge
                                    variant="secondary"
                                    className="capitalize"
                                >
                                    {last.sender_role}
                                </Badge>
                                {last.is_internal_note && (
                                    <Badge variant="outline">Internal</Badge>
                                )}
                                {last.created_at_formatted && (
                                    <span className="text-muted-foreground tabular-nums">
                                        {last.created_at_formatted}
                                    </span>
                                )}
                            </p>
                            <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">
                                {last.body}
                            </p>
                            <p className="mt-1 text-[11px] text-muted-foreground">
                                {messages.length}{' '}
                                {messages.length === 1 ? 'reply' : 'replies'} in
                                this ticket
                            </p>
                        </div>
                    </div>
                );
            },
        },
        {
            accessorKey: 'assignee_name',
            header: 'Assignee',
            cell: ({ row }) =>
                row.original.assignee_name ? (
                    <span className="flex items-center gap-2">
                        <AppAvatar
                            src={row.original.assignee_avatar}
                            name={row.original.assignee_name}
                            size="sm"
                            className="shrink-0"
                        />
                        <span className="text-sm">
                            {row.original.assignee_name}
                        </span>
                    </span>
                ) : (
                    <span className="text-sm text-muted-foreground">
                        Unassigned
                    </span>
                ),
        },
        {
            id: 'actions',
            header: () => <div className="text-right">Actions</div>,
            cell: ({ row }) => (
                <div className="flex justify-end">
                    <AppButton
                        type="button"
                        size="sm"
                        variant="outline"
                        className="focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 motion-safe:transition-transform motion-safe:active:translate-y-px"
                        onClick={() => onReply(row.original)}
                        icon={<MessageSquareReply className="size-3.5" />}
                    >
                        View & Reply
                    </AppButton>
                </div>
            ),
        },
    ];
}
