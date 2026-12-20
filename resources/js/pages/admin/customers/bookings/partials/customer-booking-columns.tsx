import { Link } from "@inertiajs/react";
import { Eye, MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import { StatusBadge } from "@/components/admin/status-badge";
import { show } from "@/routes/admin/customers";
import {
    type AppDataTableColumnDef,
    DataTableColumnHeader,
} from "@/components/app-datatable";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export type CustomerBookingRow = {
    id: number;
    booking_number: string;
    status: string;
    booking_type: string;
    zone_name: string | null;
    customer_name: string;
    customer_phone: string | null;
    total_amount: number;
    currency: string;
    created_at: string | null;
    created_at_formatted: string | null;
    scheduled_start_at: string | null;
};

export function getCustomerBookingColumns({
    onEdit,
    onDelete,
}: {
    onEdit: (booking: CustomerBookingRow) => void;
    onDelete: (booking: CustomerBookingRow) => void;
}): AppDataTableColumnDef<CustomerBookingRow>[] {
    return [
        {
            accessorKey: "booking_number",
            header: ({ column }) => (
                <DataTableColumnHeader column={column} title="Booking #" />
            ),
            cell: ({ row }) => (
                <div>
                    <p className="font-medium">
                        <Link href={`/admin/bookings/${row.original.id}`}>
                            {row.original.booking_number}
                        </Link>
                    </p>
                    <p className="text-xs text-muted-foreground">
                        #{row.original.id}
                    </p>
                </div>
            ),
        },
        {
            accessorKey: "customer_name",
            header: ({ column }) => (
                <DataTableColumnHeader column={column} title="Customer" />
            ),
            cell: ({ row }) => (
                <div>
                    <p className="font-medium">{row.original.customer_name}</p>
                    <p className="text-xs text-muted-foreground">
                        {row.original.customer_phone ?? "No phone"}
                    </p>
                </div>
            ),
        },
        {
            accessorKey: "zone_name",
            header: ({ column }) => (
                <DataTableColumnHeader column={column} title="Zone" />
            ),
            cell: ({ row }) => (
                <span className="tabular-nums">
                    {row.original.zone_name ?? "—"}
                </span>
            ),
        },
        {
            accessorKey: "booking_type",
            header: ({ column }) => (
                <DataTableColumnHeader column={column} title="Type" />
            ),
            cell: ({ row }) => (
                <span className="capitalize text-sm">
                    {row.original.booking_type}
                </span>
            ),
        },
        {
            accessorKey: "status",
            header: ({ column }) => (
                <DataTableColumnHeader column={column} title="Status" />
            ),
            cell: ({ row }) => <StatusBadge status={row.original.status} />,
        },
        {
            accessorKey: "total_amount",
            header: ({ column }) => (
                <DataTableColumnHeader column={column} title="Total" />
            ),
            cell: ({ row }) => (
                <span className="font-medium tabular-nums">
                    {row.original.currency}{" "}
                    {row.original.total_amount.toFixed(2)}
                </span>
            ),
        },
        {
            accessorKey: "created_at",
            header: ({ column }) => (
                <DataTableColumnHeader column={column} title="Created" />
            ),
            cell: ({ row }) => (
                <span className="text-xs text-muted-foreground tabular-nums">
                    {row.original.created_at_formatted ?? "—"}
                </span>
            ),
        },
        {
            id: "actions",
            enableSorting: false,
            enableHiding: false,
            header: () => <div className="text-right">Actions</div>,
            cell: ({ row }) => {
                const booking = row.original;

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
                                    <Link href={show(booking.id)}>
                                        <Eye className="mr-2 size-4" />
                                        View
                                    </Link>
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                );
            },
        },
    ];
}
