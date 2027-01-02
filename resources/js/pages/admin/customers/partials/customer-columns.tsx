import { Link } from '@inertiajs/react';
import { Eye, MoreHorizontal, Package, Pencil, Trash2 } from 'lucide-react';
import { StatusBadge } from '@/components/admin/status-badge';
import {
    type AppDataTableColumnDef,
    DataTableColumnHeader,
} from '@/components/app-datatable';
import { Badge } from '@/components/ui/badge';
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
import { bookings, servicepacks, show } from '@/routes/admin/customers';
import type { CustomerRow } from './types';

export function getCustomerColumns({
    onEdit,
    onDelete,
}: {
    onEdit: (customer: CustomerRow) => void;
    onDelete: (customer: CustomerRow) => void;
}): AppDataTableColumnDef<CustomerRow>[] {
    return [
        {
            accessorKey: 'display_name',
            header: ({ column }) => (
                <DataTableColumnHeader column={column} title="Customer" />
            ),
            cell: ({ row }) => {
                const getInitials = useInitials();
                return (
                    <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8 shrink-0">
                            <AvatarImage
                                src={row.original.avatar ?? undefined}
                                alt={row.original.display_name}
                            />
                            <AvatarFallback className="bg-primary/15 font-medium text-primary">
                                {getInitials(row.original.display_name)}
                            </AvatarFallback>
                        </Avatar>
                        <div>
                            <p className="font-medium">
                                {row.original.display_name}
                            </p>
                            <p className="text-xs text-muted-foreground">
                                {row.original.email ?? 'No email'}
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
                <span className="tabular-nums">
                    {row.original.phone ?? 'No phone'}
                </span>
            ),
        },
        {
            accessorKey: 'addresses_count',
            header: ({ column }) => (
                <DataTableColumnHeader column={column} title="Addresses" />
            ),
            cell: ({ row }) => (
                <span className="tabular-nums">
                    {row.original.addresses_count} saved
                </span>
            ),
        },
        {
            accessorKey: 'bookings_count',
            header: ({ column }) => (
                <DataTableColumnHeader column={column} title="Bookings" />
            ),
            cell: ({ row }) => (
                <Link href={bookings(row.original.id).url}>
                    <Badge
                        variant="secondary"
                        className="tabular-nums hover:bg-primary/15"
                    >
                        {row.original.bookings_count ?? 0} bookings
                    </Badge>
                </Link>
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
            accessorKey: 'created_at',
            header: ({ column }) => (
                <DataTableColumnHeader column={column} title="Joined" />
            ),
            cell: ({ row }) => (
                <span className="text-xs text-muted-foreground tabular-nums">
                    {row.original.created_at_formatted ?? '—'}
                </span>
            ),
        },
        {
            id: 'actions',
            enableSorting: false,
            enableHiding: false,
            header: () => <div className="text-right">Actions</div>,
            cell: ({ row }) => {
                const customer = row.original;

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
                                    <Link href={bookings(customer.id).url}>
                                        <Eye className="mr-2 size-4" />
                                        Bookings
                                    </Link>
                                </DropdownMenuItem>
                                <DropdownMenuItem asChild>
                                    <Link href={servicepacks(customer.id).url}>
                                        <Package className="mr-2 size-4" />
                                        Service Packs
                                    </Link>
                                </DropdownMenuItem>
                                <DropdownMenuItem asChild>
                                    <Link href={show(customer.id)}>
                                        <Eye className="mr-2 size-4" />
                                        View
                                    </Link>
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                    onClick={() => onEdit(customer)}
                                >
                                    <Pencil className="mr-2 size-4" />
                                    Edit
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem
                                    variant="destructive"
                                    onClick={() => onDelete(customer)}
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
