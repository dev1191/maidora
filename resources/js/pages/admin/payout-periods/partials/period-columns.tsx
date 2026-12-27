import { router } from '@inertiajs/react';
import {
    Calculator,
    CheckCircle2,
    Lock,
    MoreHorizontal,
} from 'lucide-react';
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
import { approve, build, close } from '@/routes/admin/payout-periods';

export type PeriodRow = {
    id: number;
    code: string;
    name: string;
    zone_name: string;
    period_start_date: string;
    period_end_date: string;
    currency: string;
    status: string;
    total_workers: number;
    total_gross_minor: number;
    total_net_minor: number;
    exception_count: number;
};

function formatMinor(minor: number, currency: string): string {
    return `${currency} ${(minor / 100).toFixed(2)}`;
}

export function createPeriodColumns(): AppDataTableColumnDef<PeriodRow>[] {
    return [
        {
            accessorKey: 'code',
            header: 'Code',
            cell: ({ row }) => (
                <span className="font-mono text-xs">{row.original.code}</span>
            ),
        },
        {
            accessorKey: 'name',
            header: 'Name',
            cell: ({ row }) => (
                <span className="font-medium">{row.original.name}</span>
            ),
        },
        {
            id: 'window',
            header: 'Window',
            cell: ({ row }) => (
                <span className="tabular-nums">
                    {row.original.period_start_date} →{' '}
                    {row.original.period_end_date}
                </span>
            ),
        },
        {
            accessorKey: 'total_workers',
            header: 'Workers',
            cell: ({ row }) => (
                <span className="tabular-nums">
                    {row.original.total_workers}
                </span>
            ),
        },
        {
            accessorKey: 'total_net_minor',
            header: 'Net Total',
            cell: ({ row }) => (
                <span className="tabular-nums">
                    {formatMinor(
                        row.original.total_net_minor,
                        row.original.currency,
                    )}
                </span>
            ),
        },
        {
            accessorKey: 'exception_count',
            header: 'Exceptions',
            cell: ({ row }) => (
                <span className="tabular-nums">
                    {row.original.exception_count}
                </span>
            ),
        },
        {
            accessorKey: 'status',
            header: 'Status',
            cell: ({ row }) => <StatusBadge status={row.original.status} />,
        },
        {
            id: 'actions',
            enableSorting: false,
            enableHiding: false,
            header: () => <div className="text-right">Workflow</div>,
            cell: ({ row }) => {
                const period = row.original;
                const hasAction =
                    period.status === 'open' ||
                    period.status === 'pending_approval' ||
                    period.status === 'approved';

                if (!hasAction) {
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
                                <DropdownMenuLabel>Workflow</DropdownMenuLabel>
                                {period.status === 'open' && (
                                    <DropdownMenuItem
                                        onClick={() =>
                                            router.post(
                                                build.url(period.id),
                                                {},
                                                { preserveScroll: true },
                                            )
                                        }
                                    >
                                        <Calculator className="mr-2 size-4" />
                                        Calculate
                                    </DropdownMenuItem>
                                )}
                                {period.status === 'pending_approval' && (
                                    <DropdownMenuItem
                                        onClick={() =>
                                            router.post(
                                                approve.url(period.id),
                                                {},
                                                { preserveScroll: true },
                                            )
                                        }
                                    >
                                        <CheckCircle2 className="mr-2 size-4" />
                                        Approve & Dispatch
                                    </DropdownMenuItem>
                                )}
                                {period.status === 'approved' && (
                                    <DropdownMenuItem
                                        onClick={() =>
                                            router.post(
                                                close.url(period.id),
                                                {},
                                                { preserveScroll: true },
                                            )
                                        }
                                    >
                                        <Lock className="mr-2 size-4" />
                                        Close
                                    </DropdownMenuItem>
                                )}
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                );
            },
        },
    ];
}
