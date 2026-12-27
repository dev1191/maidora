import { Head, router } from '@inertiajs/react';
import { Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { AppButton } from '@/components/app-button';
import { AppDataTable } from '@/components/app-datatable';
import { AppSelect } from '@/components/app-select';
import type { PaginatedResponse } from '@/components/tables/data-table-pagination';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { index } from '@/routes/admin/payouts';
import { createAccountColumns } from './partials/account-columns';
import { createPayoutColumns } from './partials/payout-columns';
import type { AccountRow, PayoutRow } from './partials/types';

export default function AdminPayoutsIndex({
    payouts,
    accounts,
    statusFilter,
    statuses,
}: {
    payouts: PaginatedResponse<PayoutRow>;
    accounts: AccountRow[];
    statusFilter: string;
    statuses: string[];
}) {
    const [payoutSearch, setPayoutSearch] = useState('');
    const [accountSearch, setAccountSearch] = useState('');

    const payoutColumns = useMemo(() => createPayoutColumns(), []);
    const accountColumns = useMemo(() => createAccountColumns(), []);

    const filteredPayouts = useMemo(() => {
        const query = payoutSearch.trim().toLowerCase();
        if (query === '') {
            return payouts.data;
        }
        return payouts.data.filter(
            (p) =>
                p.payout_number.toLowerCase().includes(query) ||
                p.worker_name.toLowerCase().includes(query) ||
                (p.period_code ?? '').toLowerCase().includes(query) ||
                (p.masked_account ?? '').toLowerCase().includes(query),
        );
    }, [payouts.data, payoutSearch]);

    const filteredAccounts = useMemo(() => {
        const query = accountSearch.trim().toLowerCase();
        if (query === '') {
            return accounts;
        }
        return accounts.filter(
            (a) =>
                a.worker_name.toLowerCase().includes(query) ||
                a.account_label.toLowerCase().includes(query) ||
                a.holder_name.toLowerCase().includes(query) ||
                a.masked_identifier.toLowerCase().includes(query),
        );
    }, [accounts, accountSearch]);

    return (
        <>
            <Head title="Worker Payouts" />

            <div className="max-w-8xl mx-auto flex w-full flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
                    <div className="space-y-1">
                        <h1 className="text-2xl font-semibold tracking-tight">
                            Payouts & Account Verification
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Review payout execution queue, exception holds, and
                            masked worker payout accounts.
                        </p>
                    </div>
                    <div className="flex items-center gap-2">
                        <AppButton variant="outline" size="sm" asChild>
                            <a href="/admin/payouts/export">Export Excel</a>
                        </AppButton>
                    </div>
                </div>

                <Tabs defaultValue="payouts" className="w-full space-y-4">
                    <TabsList>
                        <TabsTrigger value="payouts">Payout Queue</TabsTrigger>
                        <TabsTrigger value="accounts">
                            Payout Accounts
                        </TabsTrigger>
                    </TabsList>

                    <TabsContent value="payouts">
                        <Card>
                            <CardHeader>
                                <CardTitle>Payout Queue</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <AppDataTable
                                    columns={payoutColumns}
                                    data={filteredPayouts}
                                    paginated={payouts}
                                    emptyMessage="No payouts found."
                                    toolbar={
                                        <div className="flex flex-wrap items-center gap-2">
                                            <div className="relative w-64">
                                                <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                                                <Input
                                                    placeholder="Search payout #, worker, period..."
                                                    value={payoutSearch}
                                                    onChange={(e) =>
                                                        setPayoutSearch(
                                                            e.target.value,
                                                        )
                                                    }
                                                    className="h-10 rounded-[10px] pl-9"
                                                />
                                            </div>
                                            <AppSelect
                                                containerClassName="w-44"
                                                value={statusFilter}
                                                onValueChange={(value) =>
                                                    router.get(
                                                        index.url({
                                                            query: {
                                                                status: value,
                                                            },
                                                        }),
                                                    )
                                                }
                                                placeholder="All statuses"
                                                options={[
                                                    {
                                                        value: 'all',
                                                        label: 'All statuses',
                                                    },
                                                    ...statuses.map(
                                                        (status) => ({
                                                            value: status,
                                                            label: status,
                                                        }),
                                                    ),
                                                ]}
                                            />
                                        </div>
                                    }
                                />
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="accounts">
                        <Card>
                            <CardHeader>
                                <CardTitle>
                                    Masked Worker Payout Accounts
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <AppDataTable
                                    columns={accountColumns}
                                    data={filteredAccounts}
                                    emptyMessage="No payout accounts found."
                                    toolbar={
                                        <div className="relative w-64">
                                            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                                            <Input
                                                placeholder="Search worker, label, holder..."
                                                value={accountSearch}
                                                onChange={(e) =>
                                                    setAccountSearch(
                                                        e.target.value,
                                                    )
                                                }
                                                className="h-10 rounded-[10px] pl-9"
                                            />
                                        </div>
                                    }
                                />
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </div>
        </>
    );
}
