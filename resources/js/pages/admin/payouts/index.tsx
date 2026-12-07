import { Head, router } from '@inertiajs/react';
import { StatusBadge } from '@/components/admin/status-badge';
import { AppButton } from '@/components/app-button';
import {
    DataTablePagination,
    type PaginatedResponse,
} from '@/components/tables/data-table-pagination';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { verify } from '@/routes/admin/payout-accounts';
import { index, retry } from '@/routes/admin/payouts';

type PayoutRow = {
    id: number;
    payout_number: string;
    period_code: string | null;
    worker_name: string;
    worker_code: string | null;
    method: string | null;
    masked_account: string | null;
    account_verified: boolean;
    currency: string;
    gross_minor: number;
    deduction_minor: number;
    net_minor: number;
    status: string;
    failure_reason: string | null;
    external_reference: string | null;
};

type AccountRow = {
    id: number;
    worker_name: string;
    method: string;
    provider_code: string | null;
    account_label: string;
    masked_identifier: string;
    holder_name: string;
    verification_status: string;
};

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
    const formatMinor = (minor: number, currency: string) =>
        `${currency} ${(minor / 100).toFixed(2)}`;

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
                        <select
                            className="h-9 rounded-md border border-input bg-background px-3 text-sm"
                            value={statusFilter}
                            onChange={(e) =>
                                router.get(
                                    index.url({
                                        query: { status: e.target.value },
                                    }),
                                )
                            }
                        >
                            <option value="all">All statuses</option>
                            {statuses.map((status) => (
                                <option key={status} value={status}>
                                    {status}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Payout Queue</CardTitle>
                    </CardHeader>
                    <CardContent className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="border-b border-border text-xs text-muted-foreground uppercase">
                                <tr>
                                    <th className="py-2 pr-4">Payout #</th>
                                    <th className="py-2 pr-4">Period</th>
                                    <th className="py-2 pr-4">Worker</th>
                                    <th className="py-2 pr-4">Account</th>
                                    <th className="py-2 pr-4">Net Amount</th>
                                    <th className="py-2 pr-4">Status</th>
                                    <th className="py-2 pr-4">Reason / Ref</th>
                                    <th className="py-2 text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                {payouts.data.map((payout) => (
                                    <tr key={payout.id}>
                                        <td className="py-2.5 pr-4 font-mono text-xs">
                                            {payout.payout_number}
                                        </td>
                                        <td className="py-2.5 pr-4 font-mono text-xs">
                                            {payout.period_code ?? '—'}
                                        </td>
                                        <td className="py-2.5 pr-4 font-medium">
                                            {payout.worker_name}
                                        </td>
                                        <td className="py-2.5 pr-4 font-mono text-xs">
                                            {payout.masked_account ?? 'None'}
                                        </td>
                                        <td className="py-2.5 pr-4 tabular-nums">
                                            {formatMinor(
                                                payout.net_minor,
                                                payout.currency,
                                            )}
                                        </td>
                                        <td className="py-2.5 pr-4">
                                            <StatusBadge
                                                status={payout.status}
                                            />
                                        </td>
                                        <td className="py-2.5 pr-4 text-xs text-muted-foreground">
                                            {payout.failure_reason ??
                                                payout.external_reference ??
                                                '—'}
                                        </td>
                                        <td className="py-2.5 text-right">
                                            {(payout.status === 'failed' ||
                                                payout.status ===
                                                    'exception_held') && (
                                                <AppButton
                                                    size="sm"
                                                    variant="outline"
                                                    onClick={() =>
                                                        router.post(
                                                            retry.url(
                                                                payout.id,
                                                            ),
                                                            {},
                                                            {
                                                                preserveScroll: true,
                                                            },
                                                        )
                                                    }
                                                >
                                                    Retry
                                                </AppButton>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        <div className="mt-4">
                            <DataTablePagination paginated={payouts} />
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Masked Worker Payout Accounts</CardTitle>
                    </CardHeader>
                    <CardContent className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="border-b border-border text-xs text-muted-foreground uppercase">
                                <tr>
                                    <th className="py-2 pr-4">Worker</th>
                                    <th className="py-2 pr-4">Label</th>
                                    <th className="py-2 pr-4">Method</th>
                                    <th className="py-2 pr-4">
                                        Masked Identifier
                                    </th>
                                    <th className="py-2 pr-4">Holder</th>
                                    <th className="py-2 pr-4">Verification</th>
                                    <th className="py-2 text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                {accounts.map((account) => (
                                    <tr key={account.id}>
                                        <td className="py-2.5 pr-4 font-medium">
                                            {account.worker_name}
                                        </td>
                                        <td className="py-2.5 pr-4">
                                            {account.account_label}
                                        </td>
                                        <td className="py-2.5 pr-4">
                                            {account.method}
                                        </td>
                                        <td className="py-2.5 pr-4 font-mono text-xs">
                                            {account.masked_identifier}
                                        </td>
                                        <td className="py-2.5 pr-4">
                                            {account.holder_name}
                                        </td>
                                        <td className="py-2.5 pr-4">
                                            <StatusBadge
                                                status={
                                                    account.verification_status
                                                }
                                            />
                                        </td>
                                        <td className="py-2.5 text-right">
                                            {account.verification_status !==
                                                'verified' && (
                                                <AppButton
                                                    size="sm"
                                                    onClick={() =>
                                                        router.post(
                                                            verify.url(
                                                                account.id,
                                                            ),
                                                            {},
                                                            {
                                                                preserveScroll: true,
                                                            },
                                                        )
                                                    }
                                                >
                                                    Verify
                                                </AppButton>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}
