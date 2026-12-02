import { Head, router, useForm } from '@inertiajs/react';
import { Check, Plus, X } from 'lucide-react';
import { useState } from 'react';
import { StatusBadge } from '@/components/admin/status-badge';
import { AppButton } from '@/components/app-button';
import { AppInput } from '@/components/app-input';
import { AppSelect } from '@/components/app-select';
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
import { approve, index, reject, store } from '@/routes/admin/refunds';

type RefundRow = {
    id: number;
    refund_reference: string;
    payment_reference: string | null;
    booking_number: string | null;
    customer_name: string;
    amount: number;
    currency: string;
    destination: string;
    status: string;
    reason: string;
    rejection_reason: string | null;
    created_at: string | null;
};

type RefundablePaymentOption = {
    id: number;
    payment_reference: string;
    booking_number: string | null;
    customer_name: string;
    remaining_amount: number;
    currency: string;
};

export default function AdminRefundsIndex({
    refunds,
    refundablePayments,
    filters,
}: {
    refunds: PaginatedResponse<RefundRow>;
    refundablePayments: RefundablePaymentOption[];
    filters: { status: string };
}) {
    const [rejectionReasons, setRejectionReasons] = useState<
        Record<number, string>
    >({});

    const form = useForm({
        payment_id: String(refundablePayments[0]?.id ?? ''),
        amount: '',
        destination: 'customer_wallet',
        reason: '',
    });

    const paymentOptions = refundablePayments.map((payment) => ({
        label: `${payment.payment_reference} — ${payment.customer_name} (${payment.currency} ${payment.remaining_amount})`,
        value: String(payment.id),
    }));

    function submit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        form.post(store().url, {
            preserveScroll: true,
            onSuccess: () => form.reset('amount', 'reason'),
        });
    }

    return (
        <>
            <Head title="Refunds" />

            <div className="max-w-8xl mx-auto flex w-full flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
                    <div className="space-y-1">
                        <h1 className="text-2xl font-semibold tracking-tight">
                            Refunds
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Review refund requests and route payouts to customer
                            wallet or original payment method.
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {(
                            ['all', 'pending', 'processed', 'rejected'] as const
                        ).map((st) => (
                            <AppButton
                                key={st}
                                type="button"
                                size="sm"
                                variant={
                                    filters.status === st
                                        ? 'default'
                                        : 'outline'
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
                                {st}
                            </AppButton>
                        ))}
                    </div>
                </div>

                <div className="grid items-start gap-6 lg:grid-cols-12">
                    <Card className="lg:col-span-4">
                        <CardHeader>
                            <CardTitle>Create Refund</CardTitle>
                            <CardDescription>
                                Request a refund against a paid payment.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={submit} className="space-y-4">
                                <AppSelect
                                    id="refund-payment"
                                    label="Payment"
                                    value={form.data.payment_id}
                                    onValueChange={(value) =>
                                        form.setData('payment_id', value)
                                    }
                                    options={paymentOptions}
                                    placeholder="Select a payment"
                                    error={form.errors.payment_id}
                                />

                                <AppInput
                                    id="refund-amount"
                                    label="Amount"
                                    type="number"
                                    step="0.01"
                                    min="0.01"
                                    value={form.data.amount}
                                    onChange={(e) =>
                                        form.setData('amount', e.target.value)
                                    }
                                    error={form.errors.amount}
                                    required
                                />

                                <AppSelect
                                    id="refund-destination"
                                    label="Destination"
                                    value={form.data.destination}
                                    onValueChange={(value) =>
                                        form.setData('destination', value)
                                    }
                                    options={[
                                        {
                                            label: 'Customer Wallet',
                                            value: 'customer_wallet',
                                        },
                                        {
                                            label: 'Original Payment Method',
                                            value: 'original_payment_method',
                                        },
                                    ]}
                                    error={form.errors.destination}
                                />

                                <AppInput
                                    id="refund-reason"
                                    label="Reason"
                                    value={form.data.reason}
                                    onChange={(e) =>
                                        form.setData('reason', e.target.value)
                                    }
                                    error={form.errors.reason}
                                    required
                                />

                                <AppButton
                                    type="submit"
                                    loading={form.processing}
                                    icon={<Plus />}
                                    className="w-full"
                                >
                                    Create Refund Request
                                </AppButton>
                            </form>
                        </CardContent>
                    </Card>

                    <Card className="lg:col-span-8">
                        <CardHeader className="border-b border-border pb-4">
                            <CardTitle>Refund Queue</CardTitle>
                            <CardDescription>
                                Approve or reject pending customer refunds.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="divide-y divide-border">
                            {refunds.data.length === 0 ? (
                                <div className="py-10 text-center text-sm text-muted-foreground">
                                    No refunds found.
                                </div>
                            ) : (
                                refunds.data.map((refund) => (
                                    <div
                                        key={refund.id}
                                        className="space-y-3 py-4 text-sm first:pt-2 last:pb-0"
                                    >
                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                            <div className="space-y-1">
                                                <div className="flex flex-wrap items-center gap-2">
                                                    <span className="font-mono font-medium">
                                                        {
                                                            refund.refund_reference
                                                        }
                                                    </span>
                                                    <StatusBadge
                                                        status={refund.status}
                                                    />
                                                    <Badge variant="outline">
                                                        {refund.destination.replace(
                                                            /_/g,
                                                            ' ',
                                                        )}
                                                    </Badge>
                                                </div>
                                                <p className="text-xs text-muted-foreground tabular-nums">
                                                    {refund.customer_name} •{' '}
                                                    {refund.currency}{' '}
                                                    {refund.amount.toFixed(2)} •{' '}
                                                    {refund.reason}
                                                </p>
                                            </div>
                                        </div>

                                        {refund.status === 'pending' && (
                                            <div className="flex flex-wrap items-center gap-2">
                                                <AppButton
                                                    type="button"
                                                    size="sm"
                                                    icon={<Check />}
                                                    onClick={() =>
                                                        router.post(
                                                            approve.url(
                                                                refund.id,
                                                            ),
                                                            {},
                                                            {
                                                                preserveScroll: true,
                                                            },
                                                        )
                                                    }
                                                    className="h-8"
                                                >
                                                    Approve & Process
                                                </AppButton>
                                                <AppInput
                                                    placeholder="Rejection reason..."
                                                    value={
                                                        rejectionReasons[
                                                            refund.id
                                                        ] ?? ''
                                                    }
                                                    onChange={(e) =>
                                                        setRejectionReasons({
                                                            ...rejectionReasons,
                                                            [refund.id]:
                                                                e.target.value,
                                                        })
                                                    }
                                                    containerClassName="max-w-xs flex-1"
                                                    className="h-8"
                                                />
                                                <AppButton
                                                    type="button"
                                                    size="sm"
                                                    variant="destructive"
                                                    icon={<X />}
                                                    onClick={() =>
                                                        router.post(
                                                            reject.url(
                                                                refund.id,
                                                            ),
                                                            {
                                                                rejection_reason:
                                                                    rejectionReasons[
                                                                        refund
                                                                            .id
                                                                    ] ??
                                                                    'Rejected by operations',
                                                            },
                                                            {
                                                                preserveScroll: true,
                                                            },
                                                        )
                                                    }
                                                    className="h-8"
                                                >
                                                    Reject
                                                </AppButton>
                                            </div>
                                        )}
                                    </div>
                                ))
                            )}
                            <DataTablePagination paginated={refunds} />
                        </CardContent>
                    </Card>
                </div>
            </div>
        </>
    );
}

AdminRefundsIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Refunds', href: index() },
    ],
};
