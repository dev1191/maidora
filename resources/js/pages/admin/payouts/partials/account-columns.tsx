import { router } from '@inertiajs/react';
import { CheckCircle2, MoreHorizontal } from 'lucide-react';
import { StatusBadge } from '@/components/admin/status-badge';
import type { AppDataTableColumnDef } from '@/components/app-datatable';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { verify } from '@/routes/admin/payout-accounts';
import type { AccountRow } from './types';

export function createAccountColumns(): AppDataTableColumnDef<AccountRow>[] {
    return [
        {
            accessorKey: 'worker_name',
            header: 'Worker',
            cell: ({ row }) => (
                <span className="font-medium">{row.original.worker_name}</span>
            ),
        },
        {
            accessorKey: 'account_label',
            header: 'Label',
            cell: ({ row }) => row.original.account_label,
        },
        {
            accessorKey: 'method',
            header: 'Method',
            cell: ({ row }) => row.original.method,
        },
        {
            accessorKey: 'masked_identifier',
            header: 'Masked Identifier',
            cell: ({ row }) => (
                <span className="font-mono text-xs">
                    {row.original.masked_identifier}
                </span>
            ),
        },
        {
            accessorKey: 'holder_name',
            header: 'Holder',
            cell: ({ row }) => row.original.holder_name,
        },
        {
            accessorKey: 'verification_status',
            header: 'Verification',
            cell: ({ row }) => (
                <StatusBadge status={row.original.verification_status} />
            ),
        },
        {
            id: 'actions',
            enableSorting: false,
            enableHiding: false,
            header: () => <div className="text-right">Actions</div>,
            cell: ({ row }) => {
                const account = row.original;
                if (account.verification_status === 'verified') {
                    return null;
                }

                return (
                    <div className="text-right">
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="size-8"
                                >
                                    <span className="sr-only">Open menu</span>
                                    <MoreHorizontal className="size-4" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                <DropdownMenuItem
                                    onClick={() =>
                                        router.post(
                                            verify.url(account.id),
                                            {},
                                            { preserveScroll: true },
                                        )
                                    }
                                >
                                    <CheckCircle2 className="mr-2 size-4" />
                                    Verify
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                );
            },
        },
    ];
}
