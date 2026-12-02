import { Head, router } from '@inertiajs/react';
import { useState } from 'react';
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
import { adjust, freeze, index } from '@/routes/admin/wallets';

type WalletRow = {
    id: number;
    customer_id: number;
    customer_name: string;
    customer_phone: string | null;
    currency: string;
    balance: number;
    is_frozen: boolean;
    frozen_reason: string | null;
};

type WalletTransactionRow = {
    id: number;
    customer_name: string;
    direction: string;
    amount: number;
    balance_after: number;
    description: string;
    created_at: string | null;
};

export default function AdminWalletsIndex({
    wallets,
    recentTransactions,
}: {
    wallets: PaginatedResponse<WalletRow>;
    recentTransactions: WalletTransactionRow[];
}) {
    const [adjustments, setAdjustments] = useState<
        Record<number, { direction: string; amount: string; reason: string }>
    >({});

    function getAdjustment(walletId: number) {
        return (
            adjustments[walletId] ?? {
                direction: 'credit',
                amount: '',
                reason: '',
            }
        );
    }

    function updateAdjustment(
        walletId: number,
        patch: Partial<{ direction: string; amount: string; reason: string }>,
    ) {
        setAdjustments((prev) => ({
            ...prev,
            [walletId]: { ...getAdjustment(walletId), ...patch },
        }));
    }

    return (
        <>
            <Head title="Customer Wallets" />

            <div className="max-w-8xl mx-auto flex w-full flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
                    <div className="space-y-1">
                        <h1 className="text-2xl font-semibold tracking-tight">
                            Customer Wallets
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Freeze/unfreeze customer wallets and apply audited
                            manual balance adjustments.
                        </p>
                    </div>
                    <Badge variant="secondary" className="tabular-nums">
                        {wallets.total} wallets
                    </Badge>
                </div>

                <div className="grid items-start gap-6 lg:grid-cols-12">
                    <Card className="lg:col-span-8">
                        <CardHeader className="border-b border-border pb-4">
                            <CardTitle>Wallets</CardTitle>
                            <CardDescription>
                                Balances are locked transactionally on every
                                credit or debit.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="divide-y divide-border">
                            {wallets.data.length === 0 ? (
                                <div className="py-10 text-center text-sm text-muted-foreground">
                                    No customer wallets created yet.
                                </div>
                            ) : (
                                wallets.data.map((wallet) => {
                                    const draft = getAdjustment(wallet.id);

                                    return (
                                        <div
                                            key={wallet.id}
                                            className="space-y-3 py-4 text-sm first:pt-2 last:pb-0"
                                        >
                                            <div className="flex flex-wrap items-center justify-between gap-2">
                                                <div className="space-y-0.5">
                                                    <div className="flex items-center gap-2">
                                                        <span className="font-medium">
                                                            {
                                                                wallet.customer_name
                                                            }
                                                        </span>
                                                        <Badge
                                                            variant={
                                                                wallet.is_frozen
                                                                    ? 'destructive'
                                                                    : 'secondary'
                                                            }
                                                        >
                                                            {wallet.is_frozen
                                                                ? 'Frozen'
                                                                : 'Active'}
                                                        </Badge>
                                                    </div>
                                                    <p className="text-xs text-muted-foreground tabular-nums">
                                                        Balance:{' '}
                                                        {wallet.currency}{' '}
                                                        {wallet.balance.toFixed(
                                                            2,
                                                        )}
                                                    </p>
                                                </div>

                                                <AppButton
                                                    type="button"
                                                    size="sm"
                                                    variant={
                                                        wallet.is_frozen
                                                            ? 'outline'
                                                            : 'destructive'
                                                    }
                                                    onClick={() =>
                                                        router.patch(
                                                            freeze.url(
                                                                wallet.id,
                                                            ),
                                                            {},
                                                            {
                                                                preserveScroll: true,
                                                            },
                                                        )
                                                    }
                                                    className="h-8"
                                                >
                                                    {wallet.is_frozen
                                                        ? 'Unfreeze'
                                                        : 'Freeze'}
                                                </AppButton>
                                            </div>

                                            <div className="flex flex-wrap items-center gap-2">
                                                <AppSelect
                                                    value={draft.direction}
                                                    onValueChange={(value) =>
                                                        updateAdjustment(
                                                            wallet.id,
                                                            {
                                                                direction:
                                                                    value,
                                                            },
                                                        )
                                                    }
                                                    options={[
                                                        {
                                                            label: 'Credit',
                                                            value: 'credit',
                                                        },
                                                        {
                                                            label: 'Debit',
                                                            value: 'debit',
                                                        },
                                                    ]}
                                                    containerClassName="w-28"
                                                />
                                                <AppInput
                                                    type="number"
                                                    step="0.01"
                                                    min="0.01"
                                                    placeholder="Amount"
                                                    value={draft.amount}
                                                    onChange={(e) =>
                                                        updateAdjustment(
                                                            wallet.id,
                                                            {
                                                                amount: e.target
                                                                    .value,
                                                            },
                                                        )
                                                    }
                                                    containerClassName="w-32"
                                                />
                                                <AppInput
                                                    placeholder="Audit reason..."
                                                    value={draft.reason}
                                                    onChange={(e) =>
                                                        updateAdjustment(
                                                            wallet.id,
                                                            {
                                                                reason: e.target
                                                                    .value,
                                                            },
                                                        )
                                                    }
                                                    containerClassName="min-w-44 flex-1"
                                                />
                                                <AppButton
                                                    type="button"
                                                    size="sm"
                                                    onClick={() =>
                                                        router.post(
                                                            adjust.url(
                                                                wallet.id,
                                                            ),
                                                            draft,
                                                            {
                                                                preserveScroll: true,
                                                                onSuccess: () =>
                                                                    updateAdjustment(
                                                                        wallet.id,
                                                                        {
                                                                            amount: '',
                                                                            reason: '',
                                                                        },
                                                                    ),
                                                            },
                                                        )
                                                    }
                                                >
                                                    Apply
                                                </AppButton>
                                            </div>
                                        </div>
                                    );
                                })
                            )}
                            <DataTablePagination paginated={wallets} />
                        </CardContent>
                    </Card>

                    <Card className="lg:col-span-4">
                        <CardHeader className="border-b border-border pb-4">
                            <CardTitle>Recent Wallet Ledger</CardTitle>
                            <CardDescription>
                                Latest credits and debits across customer
                                wallets.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="divide-y divide-border">
                            {recentTransactions.length === 0 ? (
                                <div className="py-10 text-center text-sm text-muted-foreground">
                                    No wallet transactions yet.
                                </div>
                            ) : (
                                recentTransactions.map((tx) => (
                                    <div
                                        key={tx.id}
                                        className="space-y-1 py-3 text-xs"
                                    >
                                        <div className="flex items-center justify-between gap-2">
                                            <span className="font-medium text-foreground">
                                                {tx.customer_name}
                                            </span>
                                            <Badge
                                                variant={
                                                    tx.direction === 'credit'
                                                        ? 'secondary'
                                                        : 'outline'
                                                }
                                            >
                                                {tx.direction}{' '}
                                                {tx.amount.toFixed(2)}
                                            </Badge>
                                        </div>
                                        <p className="text-muted-foreground">
                                            {tx.description}
                                        </p>
                                    </div>
                                ))
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </>
    );
}

AdminWalletsIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Customer Wallets', href: index() },
    ],
};
