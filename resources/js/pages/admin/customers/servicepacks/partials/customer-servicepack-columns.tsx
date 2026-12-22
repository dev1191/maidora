import { StatusBadge } from '@/components/admin/status-badge';
import {
    type AppDataTableColumnDef,
    DataTableColumnHeader,
} from '@/components/app-datatable';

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

export function getCustomerServicepackColumns(): AppDataTableColumnDef<CustomerServicepackRow>[] {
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
    ];
}
