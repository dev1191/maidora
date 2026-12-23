import { Link, router } from '@inertiajs/react';
import { Eye, MoreHorizontal, Pencil, Trash2 } from 'lucide-react';
import { StatusBadge } from '@/components/admin/status-badge';
import type { AppDataTableColumnDef } from '@/components/app-datatable';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useInitials } from '@/hooks/use-initials';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { edit, show } from '@/routes/admin/workers';

export type WorkerRow = {
    id: number;
    worker_code: string;
    display_name: string;
    avatar: string | null;
    phone: string | null;
    approval_status: string;
    availability_status: string;
    home_zone: string | null;
    documents_count: number;
    approved_at: string | null;
    created_at: string | null;
};

export function createWorkerColumns(): AppDataTableColumnDef<WorkerRow>[] {
    return [
        {
            accessorKey: 'display_name',
            header: 'Worker',
            cell: ({ row }) => {
                const getInitials = useInitials();
                return (
                    <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8 shrink-0">
                            <AvatarImage
                                src={row.original.avatar ?? undefined}
                                alt={row.original.display_name}
                            />
                            <AvatarFallback
                                className="bg-primary/15 font-medium text-primary"
                            >
                                {getInitials(row.original.display_name)}
                            </AvatarFallback>
                        </Avatar>
                        <div>
                            <p className="font-medium text-foreground">
                                {row.original.display_name}
                            </p>
                            <p className="text-xs text-muted-foreground">
                                {row.original.worker_code}
                            </p>
                        </div>
                    </div>
                );
            },
        },
        {
            accessorKey: 'phone',
            header: 'Phone',
            cell: ({ row }) => (
                <span className="text-sm text-muted-foreground">
                    {row.original.phone ?? '—'}
                </span>
            ),
        },
        {
            accessorKey: 'home_zone',
            header: 'Zone',
            cell: ({ row }) => (
                <span className="text-sm">
                    {row.original.home_zone ?? 'Unassigned'}
                </span>
            ),
        },
        {
            accessorKey: 'documents_count',
            header: 'Docs',
            cell: ({ row }) => (
                <span className="text-sm tabular-nums">
                    {row.original.documents_count}
                </span>
            ),
        },
        {
            accessorKey: 'approval_status',
            header: 'Approval',
            cell: ({ row }) => (
                <StatusBadge status={row.original.approval_status} />
            ),
        },
        {
            accessorKey: 'availability_status',
            header: 'Availability',
            cell: ({ row }) => (
                <StatusBadge status={row.original.availability_status} />
            ),
        },
        {
            id: 'actions',
            enableSorting: false,
            enableHiding: false,
            header: () => <div className="text-right">Actions</div>,
            cell: ({ row }) => {
                const worker = row.original;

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
                                <DropdownMenuItem asChild>
                                    <Link href={show(worker.id)}>
                                        <Eye className="mr-2 size-4" />
                                        View
                                    </Link>
                                </DropdownMenuItem>
                                <DropdownMenuItem asChild>
                                    <Link href={edit(worker.id)}>
                                        <Pencil className="mr-2 size-4" />
                                        Edit
                                    </Link>
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem
                                    variant="destructive"
                                    onClick={() => {
                                        if (
                                            confirm(
                                                `Delete ${worker.display_name}?`,
                                            )
                                        ) {
                                            router.delete(
                                                `/admin/workers/${worker.id}`,
                                                { preserveScroll: true },
                                            );
                                        }
                                    }}
                                >
                                    <Trash2 className="mr-2 size-4" />
                                    Delete
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                );
            },
        },
    ];
}
