import { Ban, MoreHorizontal, Trash2 } from 'lucide-react';
import { StatusBadge } from '@/components/admin/status-badge';
import { AppButton } from '@/components/app-button';
import {
    type AppDataTableColumnDef,
    DataTableColumnHeader,
} from '@/components/app-datatable';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export type CustomerServicepackRow = {
    id: number;
    pack_name: string;
    visit_count: number;
    remaining_visits: number;
    used_visits: number;
    duration_minutes: number;
    price: number;
    status: string;
    expires_at_formatted: string | null;
    created_at_formatted: string | null;
};

export function getCustomerServicepackColumns(actions: {
    onCancel: (pack: CustomerServicepackRow) => void;
    onDelete: (pack: CustomerServicepackRow) => void;
}): AppDataTableColumnDef<CustomerServicepackRow>[] {
    return [
        {
            accessorKey: 'pack_name',
            header: ({ column }) => (
                <DataTableColumnHeader column={column} title="Service Pack" />
            ),
            cell: ({ row }) => (
                <div>
                    <p className="font-medium">{row.original.pack_name}</p>
                    <p className="text-xs text-muted-foreground">
                        {row.original.duration_minutes} min / visit
                    </p>
                </div>
            ),
        },
        {
            accessorKey: 'remaining_visits',
            header: ({ column }) => (
                <DataTableColumnHeader column={column} title="Visits" />
            ),
            cell: ({ row }) => (
                <span className="tabular-nums">
                    {row.original.remaining_visits} left ·{' '}
                    {row.original.used_visits}/{row.original.visit_count} used
                </span>
            ),
        },
        {
            accessorKey: 'price',
            header: ({ column }) => (
                <DataTableColumnHeader column={column} title="Price" />
            ),
            cell: ({ row }) => (
                <span className="font-medium tabular-nums">
                    {row.original.price.toFixed(2)}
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
            accessorKey: 'expires_at_formatted',
            header: ({ column }) => (
                <DataTableColumnHeader column={column} title="Expires" />
            ),
            cell: ({ row }) => (
                <span className="text-xs text-muted-foreground tabular-nums">
                    {row.original.expires_at_formatted ?? '—'}
                </span>
            ),
        },
        {
            accessorKey: 'created_at_formatted',
            header: ({ column }) => (
                <DataTableColumnHeader column={column} title="Purchased" />
            ),
            cell: ({ row }) => (
                <span className="text-xs text-muted-foreground tabular-nums">
                    {row.original.created_at_formatted ?? '—'}
                </span>
            ),
        },
        {
            id: 'actions',
            enableSorting: false,
            enableHiding: false,
            header: () => <div className="text-right">Actions</div>,
            cell: ({ row }) => {
                const pack = row.original;
                const canCancel = ['active', 'pending_payment'].includes(
                    pack.status,
                );

                return (
                    <div className="flex justify-end">
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <AppButton
                                    type="button"
                                    variant="ghost"
                                    size="icon"
                                    className="size-8"
                                    aria-label="Open service pack actions"
                                >
                                    <MoreHorizontal className="size-4" />
                                </AppButton>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-40">
                                {canCancel && (
                                    <>
                                        <DropdownMenuItem
                                            onSelect={() =>
                                                actions.onCancel(pack)
                                            }
                                        >
                                            <Ban className="mr-2 size-4" />
                                            Cancel Pack
                                        </DropdownMenuItem>
                                        <DropdownMenuSeparator />
                                    </>
                                )}
                                <DropdownMenuItem
                                    onSelect={() => actions.onDelete(pack)}
                                    className="text-destructive focus:text-destructive"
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
