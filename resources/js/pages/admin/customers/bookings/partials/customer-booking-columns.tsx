import { Link } from '@inertiajs/react';
import { Eye, MoreHorizontal } from 'lucide-react';
import { StatusBadge } from '@/components/admin/status-badge';
import { show } from '@/routes/admin/bookings';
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

export type CustomerBookingRow = {
    id: number;
    booking_number: string;
    status: string;
    booking_type: string;
    zone_name: string | null;
    customer_name: string;
    customer_phone: string | null;
    total_amount: number;
    currency: string;
    created_at: string | null;
    created_at_formatted: string | null;
    scheduled_start_at: string | null;
};

export function getCustomerBookingColumns(
    t: any,
): AppDataTableColumnDef<CustomerBookingRow>[] {
    return [
        {
            accessorKey: 'booking_number',
            header: ({ column }) => (
                <DataTableColumnHeader
                    column={column}
                    title={t('customer_bookings.columns.booking_number')}
                />
            ),
            cell: ({ row }) => (
                <div>
                    <p className="font-medium">
                        <Link href={`/admin/bookings/${row.original.id}`}>
                            {row.original.booking_number}
                        </Link>
                    </p>
                    <p className="text-xs text-muted-foreground">
                        #{row.original.id}
                    </p>
                </div>
            ),
        },
        {
            accessorKey: 'customer_name',
            header: ({ column }) => (
                <DataTableColumnHeader
                    column={column}
                    title={t('customer_bookings.columns.customer')}
                />
            ),
            cell: ({ row }) => (
                <div>
                    <p className="font-medium">{row.original.customer_name}</p>
                    <p className="text-xs text-muted-foreground">
                        {row.original.customer_phone ??
                            t('customer_bookings.no_phone')}
                    </p>
                </div>
            ),
        },
        {
            accessorKey: 'zone_name',
            header: ({ column }) => (
                <DataTableColumnHeader
                    column={column}
                    title={t('customer_bookings.columns.zone')}
                />
            ),
            cell: ({ row }) => (
                <span className="tabular-nums">
                    {row.original.zone_name ?? '—'}
                </span>
            ),
        },
        {
            accessorKey: 'booking_type',
            header: ({ column }) => (
                <DataTableColumnHeader
                    column={column}
                    title={t('customer_bookings.columns.type')}
                />
            ),
            cell: ({ row }) => (
                <span className="text-sm capitalize">
                    {row.original.booking_type}
                </span>
            ),
        },
        {
            accessorKey: 'status',
            header: ({ column }) => (
                <DataTableColumnHeader
                    column={column}
                    title={t('customer_bookings.columns.status')}
                />
            ),
            cell: ({ row }) => <StatusBadge status={row.original.status} />,
        },
        {
            accessorKey: 'total_amount',
            header: ({ column }) => (
                <DataTableColumnHeader
                    column={column}
                    title={t('customer_bookings.columns.total')}
                />
            ),
            cell: ({ row }) => (
                <span className="font-medium tabular-nums">
                    {row.original.currency}{' '}
                    {row.original.total_amount.toFixed(2)}
                </span>
            ),
        },
        {
            accessorKey: 'created_at',
            header: ({ column }) => (
                <DataTableColumnHeader
                    column={column}
                    title={t('customer_bookings.columns.created_at')}
                />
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
            header: () => (
                <div className="text-right">
                    {t('customer_bookings.columns.actions')}
                </div>
            ),
            cell: ({ row }) => {
                const booking = row.original;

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
                                        {t('customer_bookings.dialog.view')}
                                    </span>
                                    <MoreHorizontal className="size-4" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                <DropdownMenuLabel>
                                    {t('customer_bookings.columns.actions')}
                                </DropdownMenuLabel>
                                <DropdownMenuItem asChild>
                                    <Link href={show(booking.id)}>
                                        <Eye className="mr-2 size-4" />
                                        {t('customer_bookings.dialog.view')}
                                    </Link>
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                );
            },
        },
    ];
}
