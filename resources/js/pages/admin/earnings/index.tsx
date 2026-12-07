import { Head, router } from '@inertiajs/react';
import { Download } from 'lucide-react';
import { useState } from 'react';
import { StatusBadge } from '@/components/admin/status-badge';
import { AppButton } from '@/components/app-button';
import { AppInput } from '@/components/app-input';
import { AppSelect } from '@/components/app-select';
import { EarningsSummaryCards } from './partials/earnings-summary-cards';
import { StatementDetailDrawer } from './partials/statement-detail-drawer';
import {
    DataTablePagination,
    type PaginatedResponse,
} from '@/components/tables/data-table-pagination';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { reverse } from '@/routes/admin/earnings/entries';

type StatementRow = {
    id: number;
    worker_name: string;
    worker_code: string | null;
    earning_date: string;
    currency: string;
    gross_minor: number;
    reversal_minor: number;
    net_minor: number;
    available_minor: number;
    reserved_minor: number;
    paid_minor: number;
    entries_count: number;
};

type EntryRow = {
    id: number;
    worker_name: string;
    source_type: string;
    source_id: number;
    direction: string;
    amount_minor: number;
    currency: string;
    status: string;
    notes: string | null;
    earned_at: string;
};

export default function AdminEarningsIndex({
    summary,
    statements,
    entries,
    zones,
    filters,
}: {
    summary: {
        gross_minor: number;
        reversal_minor: number;
        net_minor: number;
        paid_minor: number;
    };
    statements: PaginatedResponse<StatementRow>;
    entries: EntryRow[];
    zones: Array<{ id: number; name: string }>;
    filters: { period: string; search: string; zone_id: string };
}) {
    const [selectedStatement, setSelectedStatement] =
        useState<StatementRow | null>(null);
    const [search, setSearch] = useState(filters.search);
    const formatMinor = (minor: number, currency: string) =>
        `${currency} ${(minor / 100).toFixed(2)}`;

    function applyFilter(
        patch: Partial<{ period: string; search: string; zone_id: string }>,
    ) {
        router.get(
            '/admin/earnings',
            { ...filters, search, ...patch },
            { preserveState: true, preserveScroll: true, replace: true },
        );
    }

    function exportExcel() {
        const params = new URLSearchParams({
            period: filters.period,
            ...(search ? { search } : {}),
            ...(filters.zone_id ? { zone_id: filters.zone_id } : {}),
        });
        window.location.href = `/admin/earnings/export?${params.toString()}`;
    }

    return (
        <>
            <Head title="Worker Earnings" />

            <div className="max-w-8xl mx-auto flex w-full flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
                    <div>
                        <h1 className="text-2xl font-semibold tracking-tight">
                            Worker Earnings &amp; Daily Statements
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Immutable earning entries and rebuilt daily worker
                        </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                        {(['daily', 'weekly', 'monthly', 'all'] as const).map(
                            (p) => (
                                <AppButton
                                    key={p}
                                    size="sm"
                                    variant={
                                        filters.period === p
                                            ? 'default'
                                            : 'outline'
                                    }
                                    onClick={() => applyFilter({ period: p })}
                                >
                                    {p === 'daily'
                                        ? 'Today'
                                        : p === 'weekly'
                                          ? 'Weekly'
                                          : p === 'monthly'
                                            ? 'Monthly'
                                            : 'All'}
                                </AppButton>
                            ),
                        )}
                        <AppInput
                            containerClassName="w-52"
                            placeholder="Search worker name or code"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                    applyFilter({ search });
                                }
                            }}
                        />
                        <AppSelect
                            containerClassName="w-44"
                            placeholder="All zones"
                            value={filters.zone_id || undefined}
                            onValueChange={(val) =>
                                applyFilter({ zone_id: val })
                            }
                            options={zones.map((z) => ({
                                label: z.name,
                                value: String(z.id),
                            }))}
                        />
                        <AppButton
                            size="sm"
                            variant="outline"
                            icon={<Download className="size-4" />}
                            onClick={exportExcel}
                        >
                            Export Excel
                        </AppButton>
                    </div>
                </div>

                <EarningsSummaryCards
                    summary={summary}
                    formatMinor={formatMinor}
                />

                <StatementDetailDrawer
                    statement={selectedStatement}
                    onClose={() => setSelectedStatement(null)}
                    formatMinor={formatMinor}
                />

                <Card>
                    <CardHeader>
                        <CardTitle>Daily Worker Statements</CardTitle>
                    </CardHeader>
                    <CardContent className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="border-b border-border text-xs text-muted-foreground">
                                <tr>
                                    <th className="py-2 pr-4">Date</th>
                                    <th className="py-2 pr-4">Worker</th>
                                    <th className="py-2 pr-4">Gross</th>
                                    <th className="py-2 pr-4">Reversals</th>
                                    <th className="py-2 pr-4">Net</th>
                                    <th className="py-2 pr-4">Available</th>
                                    <th className="py-2 pr-4">Reserved</th>
                                    <th className="py-2 pr-4">Paid</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                {statements.data.map((row) => (
                                    <tr
                                        key={row.id}
                                        onClick={() =>
                                            setSelectedStatement(row)
                                        }
                                        className="cursor-pointer transition-colors hover:bg-muted/50"
                                    >
                                        <td className="py-2.5 pr-4 tabular-nums">
                                            {row.earning_date}
                                        </td>
                                        <td className="py-2.5 pr-4 font-medium">
                                            {row.worker_name}
                                        </td>
                                        <td className="py-2.5 pr-4 tabular-nums">
                                            {formatMinor(
                                                row.gross_minor,
                                                row.currency,
                                            )}
                                        </td>
                                        <td className="py-2.5 pr-4 text-destructive tabular-nums">
                                            {formatMinor(
                                                row.reversal_minor,
                                                row.currency,
                                            )}
                                        </td>
                                        <td className="py-2.5 pr-4 font-medium tabular-nums">
                                            {formatMinor(
                                                row.net_minor,
                                                row.currency,
                                            )}
                                        </td>
                                        <td className="py-2.5 pr-4 tabular-nums">
                                            {formatMinor(
                                                row.available_minor,
                                                row.currency,
                                            )}
                                        </td>
                                        <td className="py-2.5 pr-4 tabular-nums">
                                            {formatMinor(
                                                row.reserved_minor,
                                                row.currency,
                                            )}
                                        </td>
                                        <td className="py-2.5 pr-4 tabular-nums">
                                            {formatMinor(
                                                row.paid_minor,
                                                row.currency,
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        <div className="mt-4">
                            <DataTablePagination paginated={statements} />
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Recent Earning Ledger Entries</CardTitle>
                    </CardHeader>
                    <CardContent className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="border-b border-border text-xs text-muted-foreground">
                                <tr>
                                    <th className="py-2 pr-4">Worker</th>
                                    <th className="py-2 pr-4">Source</th>
                                    <th className="py-2 pr-4">Direction</th>
                                    <th className="py-2 pr-4">Amount</th>
                                    <th className="py-2 pr-4">Status</th>
                                    <th className="py-2 pr-4">Notes</th>
                                    <th className="py-2 text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                {entries.map((entry) => (
                                    <tr key={entry.id}>
                                        <td className="py-2.5 pr-4 font-medium">
                                            {entry.worker_name}
                                        </td>
                                        <td className="py-2.5 pr-4">
                                            {entry.source_type} #
                                            {entry.source_id}
                                        </td>
                                        <td className="py-2.5 pr-4">
                                            <Badge variant="outline">
                                                {entry.direction}
                                            </Badge>
                                        </td>
                                        <td className="py-2.5 pr-4 tabular-nums">
                                            {formatMinor(
                                                entry.amount_minor,
                                                entry.currency,
                                            )}
                                        </td>
                                        <td className="py-2.5 pr-4">
                                            <StatusBadge
                                                status={entry.status}
                                            />
                                        </td>
                                        <td className="py-2.5 pr-4 text-muted-foreground">
                                            {entry.notes ?? '—'}
                                        </td>
                                        <td className="py-2.5 text-right">
                                            {entry.direction === 'credit' &&
                                                entry.status !== 'reversed' && (
                                                    <AppButton
                                                        size="sm"
                                                        variant="outline"
                                                        onClick={() =>
                                                            router.post(
                                                                reverse.url(
                                                                    entry.id,
                                                                ),
                                                                {
                                                                    reason: 'Admin adjustment reversal',
                                                                },
                                                                {
                                                                    preserveScroll: true,
                                                                },
                                                            )
                                                        }
                                                    >
                                                        Reverse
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
