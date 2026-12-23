import { router } from '@inertiajs/react';
import { Award, MoreHorizontal } from 'lucide-react';
import { StatusBadge } from '@/components/admin/status-badge';
import {
    type AppDataTableColumnDef,
    DataTableColumnHeader,
} from '@/components/app-datatable';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { reward as markRewarded } from '@/routes/admin/referrals';

export type ReferralItem = {
    id: number;
    code: string;
    referrer_name: string;
    referrer_email: string | null;
    referred_name: string;
    referred_email: string | null;
    booking_number: string | null;
    status: string;
    referrer_reward_amount: number;
    referred_reward_amount: number;
    qualified_at: string | null;
    rewarded_at: string | null;
};

export function createReferralColumns({
    canManage,
}: {
    canManage: boolean;
}): AppDataTableColumnDef<ReferralItem>[] {
    return [
        {
            accessorKey: 'code',
            header: ({ column }) => (
                <DataTableColumnHeader column={column} title="Code" />
            ),
            cell: ({ row }) => (
                <div>
                    <p className="font-mono text-sm font-semibold">
                        {row.original.code}
                    </p>
                    {row.original.booking_number && (
                        <p className="text-xs text-muted-foreground">
                            Booking {row.original.booking_number}
                        </p>
                    )}
                </div>
            ),
        },
        {
            accessorKey: 'referrer_name',
            header: ({ column }) => (
                <DataTableColumnHeader column={column} title="Referrer" />
            ),
            cell: ({ row }) => (
                <div>
                    <p className="font-medium">{row.original.referrer_name}</p>
                    <p className="text-xs text-muted-foreground">
                        {row.original.referrer_email ?? '—'}
                    </p>
                </div>
            ),
        },
        {
            accessorKey: 'referred_name',
            header: ({ column }) => (
                <DataTableColumnHeader column={column} title="Referred" />
            ),
            cell: ({ row }) => (
                <div>
                    <p className="font-medium">{row.original.referred_name}</p>
                    <p className="text-xs text-muted-foreground">
                        {row.original.referred_email ?? '—'}
                    </p>
                </div>
            ),
        },
        {
            accessorKey: 'status',
            header: ({ column }) => (
                <DataTableColumnHeader column={column} title="Status" />
            ),
            cell: ({ row }) => <StatusBadge status={row.original.status} />,
        },
        {
            accessorKey: 'referrer_reward_amount',
            header: ({ column }) => (
                <DataTableColumnHeader column={column} title="Rewards" />
            ),
            cell: ({ row }) => (
                <div className="text-sm tabular-nums">
                    <p>{row.original.referrer_reward_amount}</p>
                    <p className="text-xs text-muted-foreground">
                        Referred {row.original.referred_reward_amount}
                    </p>
                </div>
            ),
        },
        {
            accessorKey: 'qualified_at',
            header: ({ column }) => (
                <DataTableColumnHeader column={column} title="Qualified" />
            ),
            cell: ({ row }) => (
                <span className="text-sm tabular-nums">
                    {row.original.qualified_at ?? '—'}
                </span>
            ),
        },
        {
            id: 'actions',
            enableSorting: false,
            enableHiding: false,
            header: () => <div className="text-right">Actions</div>,
            cell: ({ row }) => {
                const referral = row.original;
                if (!canManage || referral.status === 'rewarded') {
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
                                            markRewarded(referral.id).url,
                                            {},
                                            { preserveScroll: true },
                                        )
                                    }
                                >
                                    <Award className="mr-2 size-4" />
                                    Mark Rewarded
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                );
            },
        },
    ];
}
