import { router } from '@inertiajs/react';
import {
    Check,
    MoreHorizontal,
    RefreshCw,
    Trash2,
    X,
} from 'lucide-react';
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
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
    DropdownMenuSeparator,
    DropdownMenuSub,
    DropdownMenuSubContent,
    DropdownMenuSubTrigger,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { approve, destroy, reject, update } from '@/routes/admin/shifts';

export type ShiftRow = {
    id: number;
    worker_name: string;
    worker_code: string | null;
    zone_name: string | null;
    shift_date: string;
    scheduled_start_at: string;
    scheduled_end_at: string;
    check_in_at: string | null;
    check_out_at: string | null;
    eligible_minutes: number;
    status: string;
    rejection_reason: string | null;
};

export function createShiftColumns({
    statuses,
}: {
    statuses: string[];
}): AppDataTableColumnDef<ShiftRow>[] {
    return [
        {
            accessorKey: 'shift_date',
            header: ({ column }) => (
                <DataTableColumnHeader column={column} title="Date" />
            ),
            cell: ({ row }) => (
                <span className="tabular-nums">{row.original.shift_date}</span>
            ),
        },
        {
            accessorKey: 'worker_name',
            header: ({ column }) => (
                <DataTableColumnHeader column={column} title="Worker" />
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
            accessorKey: 'zone_name',
            header: ({ column }) => (
                <DataTableColumnHeader column={column} title="Zone" />
            ),
            cell: ({ row }) => <span>{row.original.zone_name ?? '—'}</span>,
        },
        {
            accessorKey: 'eligible_minutes',
            header: ({ column }) => (
                <DataTableColumnHeader column={column} title="Eligible Mins" />
            ),
            cell: ({ row }) => (
                <span className="tabular-nums">
                    {row.original.eligible_minutes} min
                </span>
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
            header: () => <div className="text-right">Actions</div>,
            cell: ({ row }) => {
                const shift = row.original;
                const canReview =
                    shift.status === 'checked_out' ||
                    shift.status === 'checked_in';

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
                                <DropdownMenuSub>
                                    <DropdownMenuSubTrigger>
                                        <RefreshCw className="mr-2 size-4" />
                                        Change status
                                    </DropdownMenuSubTrigger>
                                    <DropdownMenuSubContent>
                                        <DropdownMenuRadioGroup
                                            value={shift.status}
                                            onValueChange={(status) =>
                                                router.put(
                                                    update.url(shift.id),
                                                    { status },
                                                    { preserveScroll: true },
                                                )
                                            }
                                        >
                                            {statuses.map((status) => (
                                                <DropdownMenuRadioItem
                                                    key={status}
                                                    value={status}
                                                >
                                                    {status}
                                                </DropdownMenuRadioItem>
                                            ))}
                                        </DropdownMenuRadioGroup>
                                    </DropdownMenuSubContent>
                                </DropdownMenuSub>
                                {canReview && (
                                    <>
                                        <DropdownMenuItem
                                            onClick={() =>
                                                router.post(
                                                    approve.url(shift.id),
                                                    {},
                                                    { preserveScroll: true },
                                                )
                                            }
                                        >
                                            <Check className="mr-2 size-4" />
                                            Approve
                                        </DropdownMenuItem>
                                        <DropdownMenuItem
                                            onClick={() =>
                                                router.post(
                                                    reject.url(shift.id),
                                                    {
                                                        rejection_reason:
                                                            'Attendance exception rejected',
                                                    },
                                                    { preserveScroll: true },
                                                )
                                            }
                                        >
                                            <X className="mr-2 size-4" />
                                            Reject
                                        </DropdownMenuItem>
                                    </>
                                )}
                                <DropdownMenuSeparator />
                                <DropdownMenuItem
                                    variant="destructive"
                                    onClick={() => {
                                        if (confirm('Delete this shift?')) {
                                            router.delete(
                                                destroy.url(shift.id),
                                                { preserveScroll: true },
                                            );
                                        }
                                    }}
                                >
                                    <Trash2 className="mr-2 size-4" />
                                    Delete
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                );
            },
        },
    ];
}
