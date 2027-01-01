import { Link } from '@inertiajs/react';
import { StatusBadge } from '@/components/admin/status-badge';
import { AppButton } from '@/components/app-button';
import type { AppDataTableColumnDef } from '@/components/app-datatable';
import { Badge } from '@/components/ui/badge';
import { show } from '@/routes/admin/bookings';
import type { BookingRow } from './booking-types';

export function createBookingColumns(
    t: any,
): AppDataTableColumnDef<BookingRow>[] {
    return [
        {
            accessorKey: 'booking_number',
            header: t('bookings.queue.columns.booking_number'),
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
            header: t('bookings.queue.columns.customer'),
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
            header: t('bookings.queue.columns.zone'),
            cell: ({ row }) => (
                <span className="text-sm text-muted-foreground">
                    {row.original.zone_name ?? '—'}
                </span>
            ),
        },
        {
            accessorKey: 'booking_type',
            header: t('bookings.queue.columns.type'),
            cell: ({ row }) => (
                <Badge variant="outline" className="capitalize">
                    {row.original.booking_type.replace('_', ' ')}
                </Badge>
            ),
        },
        {
            accessorKey: 'status',
            header: t('bookings.queue.columns.status'),
            cell: ({ row }) => <StatusBadge status={row.original.status} />,
        },
        {
            accessorKey: 'payment_status',
            header: t('bookings.queue.columns.payment'),
            cell: ({ row }) => (
                <StatusBadge status={row.original.payment_status} />
            ),
        },
        {
            accessorKey: 'total_amount',
            header: t('bookings.queue.columns.total'),
            cell: ({ row }) => (
                <span className="font-medium text-foreground tabular-nums">
                    {row.original.currency}{' '}
                    {row.original.total_amount.toFixed(2)}
                </span>
            ),
        },
        {
            accessorKey: 'created_at',
            header: t('bookings.queue.columns.created_at'),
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
            header: () => (
                <div className="text-right">
                    {t('bookings.queue.columns.actions')}
                </div>
            ),
            cell: ({ row }) => (
                <div className="text-right">
                    <AppButton asChild size="sm" variant="outline">
                        <Link href={show(row.original.id)}>
                            {t('bookings.queue.btn_view')}
                        </Link>
                    </AppButton>
                </div>
            ),
        },
    ];
}
