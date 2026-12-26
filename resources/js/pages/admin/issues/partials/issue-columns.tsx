import { MessageSquare } from 'lucide-react';
import { StatusBadge } from '@/components/admin/status-badge';
import { AppButton } from '@/components/app-button';
import {
    type AppDataTableColumnDef,
    DataTableColumnHeader,
} from '@/components/app-datatable';
import { Badge } from '@/components/ui/badge';
import type { IssueRow } from './issue-types';

export function createIssueColumns(
    onManage: (issue: IssueRow) => void,
): AppDataTableColumnDef<IssueRow>[] {
    return [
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
                        {row.original.category} · {row.original.reporter_name}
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
                    <AppButton
                        size="sm"
                        variant="outline"
                        icon={<MessageSquare className="size-3.5" />}
                        onClick={() => onManage(row.original)}
                    >
                        Manage
                    </AppButton>
                </div>
            ),
        },
    ];
}
