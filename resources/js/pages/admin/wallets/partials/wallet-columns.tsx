import { router } from '@inertiajs/react';
import { Wallet } from 'lucide-react';
import { AppButton } from '@/components/app-button';
import type { AppDataTableColumnDef } from '@/components/app-datatable';
import { Badge } from '@/components/ui/badge';
import { freeze } from '@/routes/admin/wallets';
import type { WalletRow } from './wallet-types';

export function createWalletColumns(
    onAdjust: (wallet: WalletRow) => void,
): AppDataTableColumnDef<WalletRow>[] {
    return [
        {
            accessorKey: 'customer_name',
            header: 'Customer',
            cell: ({ row }) => (
                <div>
                    <p className="font-medium text-foreground">
                        {row.original.customer_name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                        {row.original.customer_phone ?? '—'}
                    </p>
                </div>
            ),
        },
        {
            accessorKey: 'balance',
            header: 'Balance',
            cell: ({ row }) => (
                <span className="font-medium text-foreground tabular-nums">
                    {row.original.currency} {row.original.balance.toFixed(2)}
                </span>
            ),
        },
        {
            accessorKey: 'is_frozen',
            header: 'Status',
            cell: ({ row }) => (
                <Badge
                    variant={
                        row.original.is_frozen ? 'destructive' : 'secondary'
                    }
                >
                    {row.original.is_frozen ? 'Frozen' : 'Active'}
                </Badge>
            ),
        },
        {
            id: 'actions',
            enableSorting: false,
            enableHiding: false,
            header: () => <div className="text-right">Actions</div>,
            cell: ({ row }) => {
                const wallet = row.original;

                return (
                    <div className="flex justify-end gap-2">
                        <AppButton
                            type="button"
                            size="sm"
                            variant="outline"
                            icon={<Wallet className="size-3.5" />}
                            onClick={() => onAdjust(wallet)}
                        >
                            Adjust
                        </AppButton>
                        <AppButton
                            type="button"
                            size="sm"
                            variant={
                                wallet.is_frozen ? 'outline' : 'destructive'
                            }
                            onClick={() =>
                                router.patch(
                                    freeze.url(wallet.id),
                                    {},
                                    { preserveScroll: true },
                                )
                            }
                        >
                            {wallet.is_frozen ? 'Unfreeze' : 'Freeze'}
                        </AppButton>
                    </div>
                );
            },
        },
    ];
}
