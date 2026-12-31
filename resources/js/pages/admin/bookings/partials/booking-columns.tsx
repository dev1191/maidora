import { Link } from '@inertiajs/react';
import { StatusBadge } from '@/components/admin/status-badge';
import { AppButton } from '@/components/app-button';
import type { AppDataTableColumnDef } from '@/components/app-datatable';
import { Badge } from '@/components/ui/badge';
import { show } from '@/routes/admin/bookings';
import type { BookingRow } from './booking-types';

export function createBookingColumns(): AppDataTableColumnDef<BookingRow>[] {
    return [
        {
            accessorKey: 'booking_number',
            header: 'Booking #',
            cell: ({ row }) => (
                <Link
                    href={show(row.original.id)}
                    className="font-medium text-foreground hover:underline"
                >
                    {row.original.booking_number}
                </Link>
            ),
        },
        {
            accessorKey: 'customer_name',
            header: 'Customer',
            cell: ({ row }) => (
                <div>
                    <p className="font-medium text-foreground">
                        {row.original.customer_name}
                    </p>
                    {row.original.customer_phone && (
                        <p className="text-xs text-muted-foreground">
                            {row.original.customer_phone}
                        </p>
                    )}
                </div>
            ),
        },
        {
            accessorKey: 'zone_name',
            header: 'Zone',
            cell: ({ row }) => (
                <span className="text-sm text-muted-foreground">
                    {row.original.zone_name ?? '—'}
                </span>
            ),
        },
        {
            accessorKey: 'booking_type',
            header: 'Type',
            cell: ({ row }) => (
                <Badge variant="outline" className="capitalize">
                    {row.original.booking_type.replace('_', ' ')}
                </Badge>
            ),
        },
        {
            accessorKey: 'status',
            header: 'Status',
            cell: ({ row }) => <StatusBadge status={row.original.status} />,
        },
        {
            accessorKey: 'payment_status',
            header: 'Payment',
            cell: ({ row }) => (
                <StatusBadge status={row.original.payment_status} />
            ),
        },
        {
            accessorKey: 'total_amount',
            header: 'Total',
            cell: ({ row }) => (
                <span className="font-medium text-foreground tabular-nums">
                    {row.original.currency}{' '}
                    {row.original.total_amount.toFixed(2)}
                </span>
            ),
        },
        {
            accessorKey: 'created_at',
            header: 'Created At',
            cell: ({ row }) => (
                <span className="text-xs text-muted-foreground tabular-nums">
                    {row.original.created_at ?? '—'}
                </span>
            ),
        },
        {
            id: 'actions',
            enableSorting: false,
            enableHiding: false,
            header: () => <div className="text-right">Action</div>,
            cell: ({ row }) => (
                <div className="text-right">
                    <AppButton asChild size="sm" variant="outline">
                        <Link href={show(row.original.id)}>View</Link>
                    </AppButton>
                </div>
            ),
        },
    ];
}
