import { Head, router } from '@inertiajs/react';
import { type ColumnDef } from '@tanstack/react-table';
import { useMemo } from 'react';
import { StatusBadge } from '@/components/admin/status-badge';
import { AppButton } from '@/components/app-button';
import {
    AppDataTable,
    type AppDataTableFeatures,
} from '@/components/app-datatable';
import { type PaginatedResponse } from '@/components/tables/data-table-pagination';
import { Badge } from '@/components/ui/badge';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { capture, index } from '@/routes/admin/payments';

type PaymentRow = {
    id: number;
    payment_reference: string;
    booking_id: number;
    booking_number: string | null;
    booking_status: string | null;
    customer_name: string;
    payment_method: string;
    provider: string;
    amount: number;
    refunded_amount: number;
    currency: string;
    status: string;
    paid_at: string | null;
    created_at: string | null;
};

export default function AdminPaymentsIndex({
    payments,
    filters,
    stats,
}: {
    payments: PaginatedResponse<PaymentRow>;
    filters: { status: string };
    stats: {
        paid_count: number;
        pending_count: number;
        refunded_count: number;
    };
}) {
    const columns = useMemo<ColumnDef<AppDataTableFeatures, PaymentRow>[]>(
        () => [
            {
                accessorKey: 'payment_reference',
                header: 'Reference',
                cell: ({ row }) => (
                    <span className="font-mono text-xs font-medium">
                        {row.original.payment_reference}
                    </span>
                ),
            },
            {
                accessorKey: 'booking_number',
                header: 'Booking',
                cell: ({ row }) => row.original.booking_number ?? '—',
            },
            {
                accessorKey: 'customer_name',
                header: 'Customer',
            },
            {
                accessorKey: 'provider',
                header: 'Gateway',
                cell: ({ row }) => (
                    <Badge variant="outline" className="capitalize">
                        {row.original.provider}
                    </Badge>
                ),
            },
            {
                accessorKey: 'amount',
                header: 'Amount',
                cell: ({ row }) => (
                    <span className="font-medium tabular-nums">
                        {row.original.currency} {row.original.amount.toFixed(2)}
                    </span>
                ),
            },
            {
                accessorKey: 'status',
                header: 'Status',
                cell: ({ row }) => <StatusBadge status={row.original.status} />,
            },
            {
                accessorKey: 'created_at',
                header: 'Created',
                cell: ({ row }) => (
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
                                onClick={() =>
                                    router.post(
                                        capture.url(row.original.id),
                                        {},
                                        { preserveScroll: true },
                                    )
                                }
                            >
                                Capture
                            </AppButton>
                        </div>
                    ) : null,
            },
        ],
        [],
    );

    return (
        <>
            <Head title="Payments" />

            <div className="max-w-8xl mx-auto flex w-full flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
                    <div className="space-y-1">
                        <h1 className="text-2xl font-semibold tracking-tight">
                            Payments
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Track gateway, wallet, and cash payment records
                            decoupled from booking status.
                        </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 tabular-nums">
                        <AppButton variant="outline" size="sm" asChild>
                            <a href="/admin/payments/export">Export Excel</a>
                        </AppButton>
                        <Badge variant="secondary">
                            {stats.paid_count} paid
                        </Badge>
                        <Badge variant="outline">
                            {stats.pending_count} pending
                        </Badge>
                        <Badge variant="outline">
                            {stats.refunded_count} refunded
                        </Badge>
                    </div>
                </div>

                <div className="flex flex-wrap gap-2">
                    {(
                        [
                            'all',
                            'pending',
                            'paid',
                            'partially_refunded',
                            'refunded',
                            'failed',
                        ] as const
                    ).map((st) => (
                        <AppButton
                            key={st}
                            type="button"
                            size="sm"
                            variant={
                                (filters.status || 'all') === st
                                    ? 'default'
                                    : 'outline'
                            }
                            onClick={() =>
                                router.get(
                                    index().url,
                                    st === 'all' ? {} : { status: st },
                                    { preserveState: true, replace: true },
                                )
                            }
                            className="capitalize"
                        >
                            {st.replace('_', ' ')}
                        </AppButton>
                    ))}
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Payment Records</CardTitle>
                        <CardDescription>
                            All payment attempts and settlements across
                            gateways.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <AppDataTable
                            columns={columns}
                            data={payments.data}
                            paginated={payments}
                        />
                    </CardContent>
                </Card>
            </div>
        </>
    );
}
