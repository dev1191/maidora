import { router } from '@inertiajs/react';
import { Check, MoreHorizontal, X } from 'lucide-react';
import { StatusBadge } from '@/components/admin/status-badge';
import {
    type AppDataTableColumnDef,
    DataTableColumnHeader,
} from '@/components/app-datatable';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { approve, reject } from '@/routes/admin/shifts/leaves';

export type LeaveRow = {
    id: number;
    leave_date: string;
    reason: string | null;
    status: string;
    worker_name: string;
    worker_code: string | null;
};

export function createLeaveColumns(t: any): AppDataTableColumnDef<LeaveRow>[] {
    return [
        {
            accessorKey: 'worker_name',
            header: ({ column }) => (
                <DataTableColumnHeader
                    column={column}
                    title={t('shifts.columns.worker')}
                />
            ),
            cell: ({ row }) => (
                <div>
                    <p className="font-medium">{row.original.worker_name}</p>
                    <p className="text-xs text-muted-foreground">
                        {row.original.worker_code ?? '—'}
                    </p>
                </div>
            ),
        },
        {
            accessorKey: 'leave_date',
            header: ({ column }) => (
                <DataTableColumnHeader
                    column={column}
                    title={t('shifts.columns.date')}
                />
            ),
            cell: ({ row }) => (
                <span className="tabular-nums">{row.original.leave_date}</span>
            ),
        },
        {
            accessorKey: 'reason',
            header: ({ column }) => (
                <DataTableColumnHeader
                    column={column}
                    title={t('shifts.leaves.columns.reason')}
                />
            ),
            cell: ({ row }) => (
                <span className="text-muted-foreground">
                    {row.original.reason ?? '—'}
                </span>
            ),
        },
        {
            accessorKey: 'status',
            header: ({ column }) => (
                <DataTableColumnHeader
                    column={column}
                    title={t('shifts.columns.status')}
                />
            ),
            cell: ({ row }) => <StatusBadge status={row.original.status} />,
        },
        {
            id: 'actions',
            enableSorting: false,
            enableHiding: false,
            header: () => (
                <div className="text-right">{t('shifts.columns.actions')}</div>
            ),
            cell: ({ row }) => {
                const leave = row.original;

                return (
                    <div className="text-right">
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="size-8"
                                >
                                    <span className="sr-only">
                                        {t('shifts.leaves.columns.open_menu')}
                                    </span>
                                    <MoreHorizontal className="size-4" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                <DropdownMenuLabel>
                                    {t('shifts.columns.actions')}
                                </DropdownMenuLabel>
                                <DropdownMenuItem
                                    onClick={() =>
                                        router.post(
                                            approve.url(leave.id),
                                            {},
                                            { preserveScroll: true },
                                        )
                                    }
                                >
                                    <Check className="mr-2 size-4" />
                                    {t('shifts.leaves.columns.approve')}
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                    onClick={() =>
                                        router.post(
                                            reject.url(leave.id),
                                            {},
                                            { preserveScroll: true },
                                        )
                                    }
                                >
                                    <X className="mr-2 size-4" />
                                    {t('shifts.leaves.columns.reject')}
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                );
            },
        },
    ];
}
