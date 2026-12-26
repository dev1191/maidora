import { Head, router } from '@inertiajs/react';
import { Download } from 'lucide-react';
import { useMemo, useState } from 'react';
import { AppButton } from '@/components/app-button';
import { AppDataTable } from '@/components/app-datatable';
import { AppInput } from '@/components/app-input';
import { AppSelect } from '@/components/app-select';
import type { PaginatedResponse } from '@/components/tables/data-table-pagination';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
    createEntryColumns,
    createStatementColumns,
} from './partials/earnings-columns';
import { EarningsSummaryCards } from './partials/earnings-summary-cards';
import {
    type EntryRow,
    formatMinor,
    type StatementRow,
} from './partials/earnings-types';
import { StatementDetailDrawer } from './partials/statement-detail-drawer';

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
    const [entrySearch, setEntrySearch] = useState('');
    const [entryDirection, setEntryDirection] = useState('all');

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

    const statementColumns = useMemo(
        () => createStatementColumns((row) => setSelectedStatement(row)),
        [],
    );
    const entryColumns = useMemo(() => createEntryColumns(), []);

    const filteredEntries = useMemo(() => {
        const query = entrySearch.trim().toLowerCase();

        return entries.filter((entry) => {
            if (
                entryDirection !== 'all' &&
                entry.direction !== entryDirection
            ) {
                return false;
            }
            if (query === '') {
                return true;
            }

            return (
                entry.worker_name.toLowerCase().includes(query) ||
                entry.source_type.toLowerCase().includes(query) ||
                (entry.notes ?? '').toLowerCase().includes(query)
            );
        });
    }, [entries, entrySearch, entryDirection]);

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
                            statements.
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
                    <CardContent>
                        <AppDataTable
                            columns={statementColumns}
                            data={statements.data}
                            paginated={statements}
                            emptyMessage="No daily statements found."
                            toolbar={
                                <div className="flex flex-wrap items-center gap-2">
                                    <AppInput
                                        containerClassName="w-56"
                                        placeholder="Search worker name or code"
                                        value={search}
                                        onChange={(e) =>
                                            setSearch(e.target.value)
                                        }
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter') {
                                                applyFilter({ search });
                                            }
                                        }}
                                    />
                                    <AppSelect
                                        containerClassName="w-44"
                                        placeholder="All zones"
                                        value={filters.zone_id || 'all'}
                                        onValueChange={(val) =>
                                            applyFilter({
                                                zone_id:
                                                    val === 'all' ? '' : val,
                                            })
                                        }
                                        options={[
                                            {
                                                value: 'all',
                                                label: 'All zones',
                                            },
                                            ...zones.map((z) => ({
                                                label: z.name,
                                                value: String(z.id),
                                            })),
                                        ]}
                                    />
                                    <AppButton
                                        size="sm"
                                        variant="secondary"
                                        onClick={() => applyFilter({ search })}
                                    >
                                        Filter
                                    </AppButton>
                                </div>
                            }
                        />
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Recent Earning Ledger Entries</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <AppDataTable
                            columns={entryColumns}
                            data={filteredEntries}
                            emptyMessage="No ledger entries match your filters."
                            toolbar={
                                <div className="flex flex-wrap items-center gap-2">
                                    <AppInput
                                        containerClassName="w-56"
                                        placeholder="Search worker, source, or notes"
                                        value={entrySearch}
                                        onChange={(e) =>
                                            setEntrySearch(e.target.value)
                                        }
                                    />
                                    <AppSelect
                                        containerClassName="w-40"
                                        value={entryDirection}
                                        onValueChange={setEntryDirection}
                                        placeholder="All directions"
                                        options={[
                                            {
                                                value: 'all',
                                                label: 'All directions',
                                            },
                                            {
                                                value: 'credit',
                                                label: 'Credit',
                                            },
                                            { value: 'debit', label: 'Debit' },
                                        ]}
                                    />
                                </div>
                            }
                        />
                    </CardContent>
                </Card>
            </div>
        </>
    );
}
