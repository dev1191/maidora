import { MessageSquareReply } from 'lucide-react';
import { StatusBadge } from '@/components/admin/status-badge';
import { AppButton } from '@/components/app-button';
import type { AppDataTableColumnDef } from '@/components/app-datatable';
import { Badge } from '@/components/ui/badge';

export type SupportTicketRow = {
    id: number;
    ticket_number: string;
    subject: string;
    priority: string;
    status: string;
    assignee_name: string | null;
    created_at: string | null;
};

export function createSupportTicketColumns(
    onReply: (ticket: SupportTicketRow) => void,
): AppDataTableColumnDef<SupportTicketRow>[] {
    return [
        {
            accessorKey: 'ticket_number',
            header: 'Ticket #',
            cell: ({ row }) => (
                <span className="font-mono text-xs font-medium">
                    {row.original.ticket_number}
                </span>
            ),
        },
        {
            accessorKey: 'subject',
            header: 'Subject',
            cell: ({ row }) => (
                <span className="font-medium">{row.original.subject}</span>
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
            accessorKey: 'assignee_name',
            header: 'Assignee',
            cell: ({ row }) => (
                <span className="text-sm text-muted-foreground">
                    {row.original.assignee_name ?? 'Unassigned'}
                </span>
            ),
        },
        {
            accessorKey: 'created_at',
            header: 'Created',
            cell: ({ row }) => (
                <span className="text-xs text-muted-foreground tabular-nums">
                    {row.original.created_at ?? '—'}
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
                        onClick={() => onReply(row.original)}
                    >
                        <MessageSquareReply className="mr-1.5 size-3.5" />
                        Reply
                    </AppButton>
                </div>
            ),
        },
    ];
}
