import { MoreHorizontal, Pencil } from 'lucide-react';
import { StatusBadge } from '@/components/admin/status-badge';
import { AppButton } from '@/components/app-button';
import type { AppDataTableColumnDef } from '@/components/app-datatable';
import { Badge } from '@/components/ui/badge';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { formatBps, formatMinor, type PlanRow } from './compensation-types';

export function createPlanColumns(
    onEdit: (plan: PlanRow) => void,
): AppDataTableColumnDef<PlanRow>[] {
    return [
        {
            accessorKey: 'name',
            header: 'Plan',
            cell: ({ row }) => (
                <div>
                    <p className="font-medium text-foreground">
                        {row.original.name}
                    </p>
                    <p className="font-mono text-xs text-muted-foreground">
                        {row.original.code}
                    </p>
                </div>
            ),
        },
        {
            accessorKey: 'pay_model',
            header: 'Pay Model',
            cell: ({ row }) => (
                <Badge
                    variant={
                        row.original.pay_model === 'hybrid'
                            ? 'default'
                            : 'outline'
                    }
                    className="capitalize"
                >
                    {row.original.pay_model.replaceAll('_', ' ')}
                </Badge>
            ),
        },
        {
            accessorKey: 'hourly_rate_minor',
            header: 'Hourly Rate',
            cell: ({ row }) => (
                <span className="tabular-nums">
                    {formatMinor(
                        row.original.hourly_rate_minor,
                        row.original.currency,
                    )}
                </span>
            ),
        },
        {
            accessorKey: 'per_shift_flat_minor',
            header: 'Shift Flat',
            cell: ({ row }) => (
                <span className="tabular-nums">
                    {formatMinor(
                        row.original.per_shift_flat_minor,
                        row.original.currency,
                    )}
                </span>
            ),
        },
        {
            accessorKey: 'per_booking_flat_minor',
            header: 'Booking Bonus',
            cell: ({ row }) => (
                <span className="tabular-nums">
                    {formatMinor(
                        row.original.per_booking_flat_minor,
                        row.original.currency,
                    )}{' '}
                    + {formatBps(row.original.per_booking_percent_bps)}
                </span>
            ),
        },
        {
            accessorKey: 'assignments_count',
            header: 'Workers',
            cell: ({ row }) => (
                <span className="tabular-nums">
                    {row.original.assignments_count}
                </span>
            ),
        },
        {
            accessorKey: 'active',
            header: 'Status',
            cell: ({ row }) => (
                <StatusBadge
                    status={row.original.active ? 'active' : 'inactive'}
                />
            ),
        },
        {
            id: 'actions',
            header: () => <div className="text-right">Actions</div>,
            cell: ({ row }) => (
                <div className="flex justify-end">
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <AppButton
                                type="button"
                                variant="ghost"
                                size="icon"
                                className="size-8"
                                aria-label="Open plan actions"
                            >
                                <MoreHorizontal className="size-4" />
                            </AppButton>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-36">
                            <DropdownMenuItem
                                onSelect={() => onEdit(row.original)}
                            >
                                <Pencil className="mr-2 size-4" />
                                Edit Plan
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            ),
        },
    ];
}
