import { router } from '@inertiajs/react';
import { MoreHorizontal, RotateCcw } from 'lucide-react';
import { StatusBadge } from '@/components/admin/status-badge';
import type { AppDataTableColumnDef } from '@/components/app-datatable';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { retry } from '@/routes/admin/payouts';
import type { PayoutRow } from './types';

function formatMinor(minor: number, currency: string): string {
    return `${currency} ${(minor / 100).toFixed(2)}`;
}

export function createPayoutColumns(): AppDataTableColumnDef<PayoutRow>[] {
    return [
        {
            accessorKey: 'payout_number',
            header: 'Payout #',
            cell: ({ row }) => (
                <span className="font-mono text-xs">
                    {row.original.payout_number}
                </span>
            ),
        },
        {
            accessorKey: 'period_code',
            header: 'Period',
            cell: ({ row }) => (
                <span className="font-mono text-xs">
                    {row.original.period_code ?? '—'}
                </span>
            ),
        },
        {
            accessorKey: 'worker_name',
            header: 'Worker',
            cell: ({ row }) => (
                <span className="font-medium">{row.original.worker_name}</span>
            ),
        },
        {
            accessorKey: 'masked_account',
            header: 'Account',
            cell: ({ row }) => (
                <span className="font-mono text-xs">
                    {row.original.masked_account ?? 'None'}
                </span>
            ),
        },
        {
            accessorKey: 'net_minor',
            header: 'Net Amount',
            cell: ({ row }) => (
                <span className="tabular-nums">
                    {formatMinor(row.original.net_minor, row.original.currency)}
                </span>
            ),
        },
        {
            accessorKey: 'status',
            header: 'Status',
            cell: ({ row }) => <StatusBadge status={row.original.status} />,
        },
        {
            id: 'reason',
            header: 'Reason / Ref',
            cell: ({ row }) => (
                <span className="text-xs text-muted-foreground">
                    {row.original.failure_reason ??
                        row.original.external_reference ??
                        '—'}
                </span>
            ),
        },
        {
            id: 'actions',
            enableSorting: false,
            enableHiding: false,
            header: () => <div className="text-right">Actions</div>,
            cell: ({ row }) => {
                const payout = row.original;
                const canRetry =
                    payout.status === 'failed' ||
                    payout.status === 'exception_held';

                if (!canRetry) {
                    return null;
                }

                return (
                    <div className="text-right">
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="size-8"
                                >
                                    <span className="sr-only">Open menu</span>
                                    <MoreHorizontal className="size-4" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                <DropdownMenuItem
                                    onClick={() =>
                                        router.post(
                                            retry.url(payout.id),
                                            {},
                                            { preserveScroll: true },
                                        )
                                    }
                                >
                                    <RotateCcw className="mr-2 size-4" />
                                    Retry
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                );
            },
        },
    ];
}
