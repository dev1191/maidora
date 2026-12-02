import { Head, router } from '@inertiajs/react';
import { StatusBadge } from '@/components/admin/status-badge';
import { AppButton } from '@/components/app-button';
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
    statements,
    entries,
}: {
    statements: PaginatedResponse<StatementRow>;
    entries: EntryRow[];
}) {
    const formatMinor = (minor: number, currency: string) =>
        `${currency} ${(minor / 100).toFixed(2)}`;

    return (
        <>
            <Head title="Worker Earnings" />

            <div className="max-w-8xl mx-auto flex w-full flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="border-b border-border pb-5">
                    <h1 className="text-2xl font-semibold tracking-tight">
                        Worker Earnings & Daily Statements
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Immutable earning entries and rebuilt daily worker
                        statements.
                    </p>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Daily Worker Statements</CardTitle>
                    </CardHeader>
                    <CardContent className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="border-b border-border text-xs text-muted-foreground uppercase">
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
                                    <tr key={row.id}>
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
                            <thead className="border-b border-border text-xs text-muted-foreground uppercase">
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
