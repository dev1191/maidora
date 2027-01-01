import { MessageSquareDashed } from 'lucide-react';
import { StatusBadge } from '@/components/admin/status-badge';
import { AppButton } from '@/components/app-button';
import type { AppDataTableColumnDef } from '@/components/app-datatable';
import { Badge } from '@/components/ui/badge';
import { router } from '@inertiajs/react';
import { capture } from '@/routes/admin/payments';
import type { PaymentRow } from './payment-types';

export type PaymentColumnDef = AppDataTableColumnDef<PaymentRow>;

type CellArg = { row: { original: PaymentRow } };

const currencyOf = (row: PaymentRow): string => row.currency.toUpperCase();

export function createPaymentColumns(type: string): PaymentColumnDef[] {
    const isBookings = type !== 'servicepacks';

    return [
        {
            accessorKey: 'payment_reference',
            header: 'Reference',
            cell: ({ row }: CellArg) => (
                <span className="font-mono text-xs font-medium">
                    {row.original.payment_reference}
                </span>
            ),
        },
        ...(isBookings
            ? [
                  {
                      accessorKey: 'booking_number',
                      header: 'Booking #',
                      cell: ({ row }: CellArg) => (
                          <span className="font-medium">
                              {row.original.booking_number ?? '—'}
                          </span>
                      ),
                  },
              ]
            : [
                  {
                      accessorKey: 'service_pack_name',
                      header: 'Service Pack',
                      cell: ({ row }: CellArg) => (
                          <span className="font-medium">
                              {row.original.service_pack_name ?? '—'}
                          </span>
                      ),
                  },
              ]),
        {
            accessorKey: 'customer_name',
            header: 'Customer',
            cell: ({ row }: CellArg) => (
                <div className="min-w-0">
                    <p className="truncate font-medium">
                        {row.original.customer_name}
                    </p>
                    <p className="text-xs text-muted-foreground tabular-nums">
                        {row.original.customer_phone ?? '—'}
                    </p>
                </div>
            ),
        },
        {
            accessorKey: 'provider',
            header: 'Gateway',
            cell: ({ row }: CellArg) => (
                <Badge variant="outline" className="capitalize">
                    {row.original.provider}
                </Badge>
            ),
        },
        {
            accessorKey: 'amount',
            header: 'Amount',
            cell: ({ row }: CellArg) => (
                <span className="font-medium tabular-nums">
                    {currencyOf(row.original)} {row.original.amount.toFixed(2)}
                </span>
            ),
        },
        {
            accessorKey: 'status',
            header: 'Status',
            cell: ({ row }) => <StatusBadge status={row.original.status} />,
        },
        {
            accessorKey: 'paid_at',
            header: 'Paid At',
            cell: ({ row }: CellArg) => (
                <span className="text-xs text-muted-foreground tabular-nums">
                    {row.original.paid_at ?? '—'}
                </span>
            ),
        },
        {
            accessorKey: 'created_at',
            header: 'Created',
            cell: ({ row }: CellArg) => (
                <span className="text-xs text-muted-foreground tabular-nums">
                    {row.original.created_at ?? '—'}
                </span>
            ),
        },
        {
            id: 'actions',
            header: '',
            cell: ({ row }) =>
                row.original.status === 'pending' ? (
                    <div className="text-right">
                        <AppButton
                            type="button"
                            size="sm"
                            variant="outline"
                            className="focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.995]"
                            onClick={() =>
                                router.post(
                                    capture.url(row.original.id),
                                    {},
                                    { preserveScroll: true },
                                )
                            }
                            icon={<MessageSquareDashed className="size-3.5" />}
                        >
                            Capture
                        </AppButton>
                    </div>
                ) : null,
        },
    ];
}
