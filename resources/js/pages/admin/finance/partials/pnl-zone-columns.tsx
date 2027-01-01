import type { AppDataTableColumnDef } from '@/components/app-datatable';
import { fmtMoney, type PnlZoneRow } from './pnl-types';

export function createPnlZoneColumns(
    currency: string,
): AppDataTableColumnDef<PnlZoneRow>[] {
    return [
        {
            accessorKey: 'zone_name',
            header: 'Service Zone',
            cell: ({ row }) => (
                <span className="font-medium text-foreground">
                    {row.original.zone_name}
                </span>
            ),
        },
        {
            accessorKey: 'revenue',
            header: 'Revenue',
            cell: ({ row }) => (
                <span className="tabular-nums">
                    {fmtMoney(currency, row.original.revenue)}
                </span>
            ),
        },
        {
            accessorKey: 'worker_cost',
            header: 'Worker Cost',
            cell: ({ row }) => (
                <span className="tabular-nums text-destructive">
                    {fmtMoney(currency, row.original.worker_cost)}
                </span>
            ),
        },
        {
            accessorKey: 'profit',
            header: 'Profit / (Loss)',
            cell: ({ row }) => (
                <span
                    className={`font-semibold tabular-nums ${
                        row.original.profit >= 0
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : 'text-destructive'
                    }`}
                >
                    {fmtMoney(currency, row.original.profit)}
                </span>
            ),
        },
        {
            accessorKey: 'margin_percent',
            header: 'Margin',
            cell: ({ row }) => (
                <span className="tabular-nums">
                    {row.original.margin_percent.toFixed(1)}%
                </span>
            ),
        },
    ];
}
