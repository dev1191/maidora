import { Head } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import i18n from '@/i18n';
import { useMemo, useState } from 'react';
import { AppDataTable } from '@/components/app-datatable';
import { AppInput } from '@/components/app-input';
import { AppSelect } from '@/components/app-select';
import type { PaginatedResponse } from '@/components/tables/data-table-pagination';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { dashboard } from '@/routes/admin';
import { index } from '@/routes/admin/wallets';
import { WalletAdjustDrawer } from './partials/wallet-adjust-drawer';
import { createWalletColumns } from './partials/wallet-columns';
import type { WalletRow, WalletTransactionRow } from './partials/wallet-types';

export default function AdminWalletsIndex({
    wallets,
    recentTransactions,
}: {
    wallets: PaginatedResponse<WalletRow>;
    recentTransactions: WalletTransactionRow[];
}) {
    const { t } = useTranslation('admin');
    const [selectedWallet, setSelectedWallet] = useState<WalletRow | null>(
        null,
    );
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');

    const activeCount = wallets.data.filter((w) => !w.is_frozen).length;
    const frozenCount = wallets.data.filter((w) => w.is_frozen).length;
    const totalBalance = wallets.data.reduce((sum, w) => sum + w.balance, 0);
    const primaryCurrency = wallets.data[0]?.currency ?? '';

    const summary = [
        {
            label: t('wallets.summary.total_wallets'),
            value: String(wallets.total),
        },
        {
            label: t('wallets.summary.active_on_page'),
            value: String(activeCount),
        },
        {
            label: t('wallets.summary.frozen_on_page'),
            value: String(frozenCount),
        },
        {
            label: t('wallets.summary.page_balance'),
            value: primaryCurrency
                ? `${primaryCurrency} ${totalBalance.toFixed(2)}`
                : totalBalance.toFixed(2),
        },
    ];

    const filteredWallets = useMemo(() => {
        const query = search.trim().toLowerCase();

        return wallets.data.filter((wallet) => {
            if (statusFilter === 'active' && wallet.is_frozen) {
                return false;
            }
            if (statusFilter === 'frozen' && !wallet.is_frozen) {
                return false;
            }
            if (query === '') {
                return true;
            }

            return (
                wallet.customer_name.toLowerCase().includes(query) ||
                (wallet.customer_phone ?? '').toLowerCase().includes(query)
            );
        });
    }, [wallets.data, search, statusFilter]);

    const columns = useMemo(
        () => createWalletColumns((wallet) => setSelectedWallet(wallet), t),
        [t],
    );

    return (
        <>
            <Head title={t('wallets.title')} />

            <div className="max-w-8xl mx-auto flex w-full flex-1 flex-col gap-8 p-4 md:p-6">
                <header className="space-y-2 border-b border-border pb-6">
                    <h1 className="min-w-0 text-3xl font-semibold tracking-tight [overflow-wrap:break-word] text-foreground">
                        {t('wallets.title')}
                    </h1>
                    <p className="max-w-2xl text-sm text-muted-foreground">
                        {t('wallets.subtitle')}
                    </p>
                </header>

                <dl className="grid grid-cols-2 divide-y divide-border border-b border-border sm:grid-cols-4 sm:divide-x sm:divide-y-0">
                    {summary.map((item) => (
                        <div
                            key={item.label}
                            className="flex flex-col gap-1 py-4 sm:px-5 sm:first:pl-0 sm:last:pr-0"
                        >
                            <dt className="text-xs text-muted-foreground">
                                {item.label}
                            </dt>
                            <dd className="text-2xl font-semibold tracking-tight text-foreground tabular-nums">
                                {item.value}
                            </dd>
                        </div>
                    ))}
                </dl>

                <div className="grid items-start gap-6 lg:grid-cols-12">
                    <Card className="lg:col-span-8">
                        <CardHeader>
                            <CardTitle className="text-base">
                                {t('wallets.directory.title')}
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <AppDataTable
                                columns={columns}
                                data={filteredWallets}
                                paginated={wallets}
                                emptyMessage={t('wallets.directory.empty')}
                                toolbar={
                                    <div className="flex flex-wrap items-center gap-2">
                                        <AppInput
                                            containerClassName="w-56"
                                            placeholder={t(
                                                'wallets.directory.search_placeholder',
                                            )}
                                            value={search}
                                            onChange={(e) =>
                                                setSearch(e.target.value)
                                            }
                                        />
                                        <AppSelect
                                            containerClassName="w-36"
                                            value={statusFilter}
                                            onValueChange={setStatusFilter}
                                            placeholder={t(
                                                'wallets.directory.status_all',
                                            )}
                                            options={[
                                                {
                                                    value: 'all',
                                                    label: t(
                                                        'wallets.directory.status_all',
                                                    ),
                                                },
                                                {
                                                    value: 'active',
                                                    label: t(
                                                        'wallets.directory.status_active',
                                                    ),
                                                },
                                                {
                                                    value: 'frozen',
                                                    label: t(
                                                        'wallets.directory.status_frozen',
                                                    ),
                                                },
                                            ]}
                                        />
                                    </div>
                                }
                            />
                        </CardContent>
                    </Card>

                    <Card className="lg:col-span-4">
                        <CardHeader>
                            <CardTitle className="text-base">
                                {t('wallets.recent_transactions.title')}
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="divide-y divide-border">
                            {recentTransactions.length === 0 ? (
                                <p className="py-6 text-center text-sm text-muted-foreground">
                                    {t('wallets.recent_transactions.empty')}
                                </p>
                            ) : (
                                recentTransactions.map((tx) => (
                                    <div
                                        key={tx.id}
                                        className="flex items-start justify-between gap-3 py-3 text-xs first:pt-0 last:pb-0"
                                    >
                                        <div className="min-w-0">
                                            <p className="truncate font-medium text-foreground">
                                                {tx.customer_name}
                                            </p>
                                            <p className="truncate text-muted-foreground">
                                                {tx.description}
                                            </p>
                                        </div>
                                        <span
                                            className={`shrink-0 font-medium tabular-nums ${
                                                tx.direction === 'credit'
                                                    ? 'text-foreground'
                                                    : 'text-destructive'
                                            }`}
                                        >
                                            {tx.direction === 'credit'
                                                ? '+'
                                                : '-'}
                                            {tx.amount.toFixed(2)}
                                        </span>
                                    </div>
                                ))
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>

            <WalletAdjustDrawer
                wallet={selectedWallet}
                onClose={() => setSelectedWallet(null)}
            />
        </>
    );
}

AdminWalletsIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: i18n.t('wallets.title'), href: index() },
    ],
};
