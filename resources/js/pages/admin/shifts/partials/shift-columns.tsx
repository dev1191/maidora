import { router } from '@inertiajs/react';
import { Check, MoreHorizontal, RefreshCw, Trash2, X } from 'lucide-react';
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
    t,
}: {
    statuses: string[];
    t: any;
}): AppDataTableColumnDef<ShiftRow>[] {
    return [
        {
            accessorKey: 'shift_date',
            header: ({ column }) => (
                <DataTableColumnHeader
                    column={column}
                    title={t('shifts.columns.date')}
                />
            ),
            cell: ({ row }) => (
                <span className="tabular-nums">{row.original.shift_date}</span>
            ),
        },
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
            accessorKey: 'zone_name',
            header: ({ column }) => (
                <DataTableColumnHeader
                    column={column}
                    title={t('shifts.columns.zone')}
                />
            ),
            cell: ({ row }) => <span>{row.original.zone_name ?? '—'}</span>,
        },
        {
            accessorKey: 'eligible_minutes',
            header: ({ column }) => (
                <DataTableColumnHeader
                    column={column}
                    title={t('shifts.columns.eligible_minutes')}
                />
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
                                    <span className="sr-only">
                                        {t('shifts.columns.open_menu')}
                                    </span>
                                    <MoreHorizontal className="size-4" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                <DropdownMenuLabel>
                                    {t('shifts.columns.actions')}
                                </DropdownMenuLabel>
                                <DropdownMenuSub>
                                    <DropdownMenuSubTrigger>
                                        <RefreshCw className="mr-2 size-4" />
                                        {t('shifts.columns.change_status')}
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
                                            {t('shifts.columns.approve')}
                                        </DropdownMenuItem>
                                        <DropdownMenuItem
                                            onClick={() =>
                                                router.post(
                                                    reject.url(shift.id),
                                                    {
                                                        rejection_reason: t(
                                                            'shifts.columns.rejection_reason',
                                                        ),
                                                    },
                                                    { preserveScroll: true },
                                                )
                                            }
                                        >
                                            <X className="mr-2 size-4" />
                                            {t('shifts.columns.reject')}
                                        </DropdownMenuItem>
                                    </>
                                )}
                                <DropdownMenuSeparator />
                                <DropdownMenuItem
                                    variant="destructive"
                                    onClick={() => {
                                        if (
                                            confirm(
                                                t(
                                                    'shifts.columns.delete_confirm',
                                                ),
                                            )
                                        ) {
                                            router.delete(
                                                destroy.url(shift.id),
                                                { preserveScroll: true },
                                            );
                                        }
                                    }}
                                >
                                    <Trash2 className="mr-2 size-4" />
                                    {t('shifts.columns.delete')}
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                );
            },
        },
    ];
}
