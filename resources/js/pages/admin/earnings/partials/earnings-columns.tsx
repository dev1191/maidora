import { router } from '@inertiajs/react';
import { StatusBadge } from '@/components/admin/status-badge';
import { AppButton } from '@/components/app-button';
import type { AppDataTableColumnDef } from '@/components/app-datatable';
import { Badge } from '@/components/ui/badge';
import { reverse } from '@/routes/admin/earnings/entries';
import {
    type EntryRow,
    formatMinor,
    type StatementRow,
} from './earnings-types';

export function createStatementColumns(
    onSelect: (statement: StatementRow) => void,
): AppDataTableColumnDef<StatementRow>[] {
    return [
        {
            accessorKey: 'earning_date',
            header: 'Date',
            cell: ({ row }) => (
                <span className="tabular-nums">
                    {row.original.earning_date}
                </span>
            ),
        },
        {
            accessorKey: 'worker_name',
            header: 'Worker',
            cell: ({ row }) => (
                <button
                    type="button"
                    onClick={() => onSelect(row.original)}
                    className="text-left font-medium text-foreground hover:underline"
                >
                    {row.original.worker_name}
                </button>
            ),
        },
        {
            accessorKey: 'gross_minor',
            header: 'Gross',
            cell: ({ row }) => (
                <span className="tabular-nums">
                    {formatMinor(
                        row.original.gross_minor,
                        row.original.currency,
                    )}
                </span>
            ),
        },
        {
            accessorKey: 'reversal_minor',
            header: 'Reversals',
            cell: ({ row }) => (
                <span className="text-destructive tabular-nums">
                    {formatMinor(
                        row.original.reversal_minor,
                        row.original.currency,
                    )}
                </span>
            ),
        },
        {
            accessorKey: 'net_minor',
            header: 'Net',
            cell: ({ row }) => (
                <span className="font-medium tabular-nums">
                    {formatMinor(row.original.net_minor, row.original.currency)}
                </span>
            ),
        },
        {
            accessorKey: 'available_minor',
            header: 'Available',
            cell: ({ row }) => (
                <span className="tabular-nums">
                    {formatMinor(
                        row.original.available_minor,
                        row.original.currency,
                    )}
                </span>
            ),
        },
        {
            accessorKey: 'reserved_minor',
            header: 'Reserved',
            cell: ({ row }) => (
                <span className="tabular-nums">
                    {formatMinor(
                        row.original.reserved_minor,
                        row.original.currency,
                    )}
                </span>
            ),
        },
        {
            accessorKey: 'paid_minor',
            header: 'Paid',
            cell: ({ row }) => (
                <span className="tabular-nums">
                    {formatMinor(
                        row.original.paid_minor,
                        row.original.currency,
                    )}
                </span>
            ),
        },
        {
            id: 'actions',
            enableSorting: false,
            enableHiding: false,
            header: () => <div className="text-right">Action</div>,
            cell: ({ row }) => (
                <div className="text-right">
                    <AppButton
                        size="sm"
                        variant="outline"
                        onClick={() => onSelect(row.original)}
                    >
                        View
                    </AppButton>
                </div>
            ),
        },
    ];
}

export function createEntryColumns(): AppDataTableColumnDef<EntryRow>[] {
    return [
        {
            accessorKey: 'worker_name',
            header: 'Worker',
            cell: ({ row }) => (
                <span className="font-medium">{row.original.worker_name}</span>
            ),
        },
        {
            accessorKey: 'source_type',
            header: 'Source',
            cell: ({ row }) => (
                <span>
                    {row.original.source_type} #{row.original.source_id}
                </span>
            ),
        },
        {
            accessorKey: 'direction',
            header: 'Direction',
            cell: ({ row }) => (
                <Badge variant="outline">{row.original.direction}</Badge>
            ),
        },
        {
            accessorKey: 'amount_minor',
            header: 'Amount',
            cell: ({ row }) => (
                <span className="tabular-nums">
                    {formatMinor(
                        row.original.amount_minor,
                        row.original.currency,
                    )}
                </span>
            ),
        },
        {
            accessorKey: 'status',
            header: 'Status',
            cell: ({ row }) => <StatusBadge status={row.original.status} />,
        },
        {
            accessorKey: 'notes',
            header: 'Notes',
            cell: ({ row }) => (
                <span className="text-muted-foreground">
                    {row.original.notes ?? '—'}
                </span>
            ),
        },
        {
            id: 'actions',
            enableSorting: false,
            enableHiding: false,
            header: () => <div className="text-right">Action</div>,
            cell: ({ row }) => {
                const entry = row.original;

                return (
                    <div className="text-right">
                        {entry.direction === 'credit' &&
                            entry.status !== 'reversed' && (
                                <AppButton
                                    size="sm"
                                    variant="destructive"
                                    onClick={() =>
                                        router.post(
                                            reverse.url(entry.id),
                                            {},
                                            { preserveScroll: true },
                                        )
                                    }
                                >
                                    Reverse
                                </AppButton>
                            )}
                    </div>
                );
            },
        },
    ];
}
