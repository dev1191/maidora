import { Head, router } from '@inertiajs/react';
import { StatusBadge } from '@/components/admin/status-badge';
import { AppButton } from '@/components/app-button';
import {
    DataTablePagination,
    type PaginatedResponse,
} from '@/components/tables/data-table-pagination';
import { Badge } from '@/components/ui/badge';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { dashboard } from '@/routes/admin';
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
                                filters.status === st ? 'default' : 'outline'
                            }
                            onClick={() =>
                                router.get(
                                    index().url,
                                    { status: st },
                                    { preserveState: true },
                                )
                            }
                            className="h-8 capitalize"
                        >
                            {st.replace(/_/g, ' ')}
                        </AppButton>
                    ))}
                </div>

                <Card>
                    <CardHeader className="border-b border-border pb-4">
                        <CardTitle>Payment Transactions</CardTitle>
                        <CardDescription>
                            All checkout, wallet, and cash payment tenders.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="divide-y divide-border">
                        {payments.data.length === 0 ? (
                            <div className="py-10 text-center text-sm text-muted-foreground">
                                No payments found for this filter.
                            </div>
                        ) : (
                            payments.data.map((payment) => (
                                <div
                                    key={payment.id}
                                    className="flex flex-wrap items-center justify-between gap-4 py-3.5 text-sm"
                                >
                                    <div className="min-w-0 space-y-1">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <span className="font-mono font-medium">
                                                {payment.payment_reference}
                                            </span>
                                            <StatusBadge
                                                status={payment.status}
                                            />
                                            <Badge variant="outline">
                                                {payment.payment_method}
                                            </Badge>
                                        </div>
                                        <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground tabular-nums">
                                            <span>{payment.customer_name}</span>
                                            {payment.booking_number && (
                                                <span>
                                                    Booking{' '}
                                                    {payment.booking_number}
                                                </span>
                                            )}
                                            <span>
                                                {payment.currency}{' '}
                                                {payment.amount.toFixed(2)}
                                            </span>
                                            {payment.refunded_amount > 0 && (
                                                <span>
                                                    Refunded {payment.currency}{' '}
                                                    {payment.refunded_amount.toFixed(
                                                        2,
                                                    )}
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    {payment.status === 'pending' && (
                                        <AppButton
                                            type="button"
                                            size="sm"
                                            variant="outline"
                                            onClick={() =>
                                                router.post(
                                                    capture.url(payment.id),
                                                    {},
                                                    { preserveScroll: true },
                                                )
                                            }
                                            className="h-8"
                                        >
                                            Mark Captured
                                        </AppButton>
                                    )}
                                </div>
                            ))
                        )}
                        <DataTablePagination paginated={payments} />
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

AdminPaymentsIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Payments', href: index() },
    ],
};
