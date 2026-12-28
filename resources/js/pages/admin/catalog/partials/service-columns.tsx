import { router } from '@inertiajs/react';
import { MoreHorizontal, Pencil, Power, Trash2 } from 'lucide-react';
import { StatusBadge } from '@/components/admin/status-badge';
import type { AppDataTableColumnDef } from '@/components/app-datatable';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { toggle as toggleService } from '@/routes/admin/catalog/services';
import type { ServiceItem } from './service';

const PRICING_MODEL_LABELS: Record<string, string> = {
    duration: 'Hourly / Duration',
    fixed: 'Fixed price',
    package: 'Package',
};

export function createServiceColumns({
    canManage,
    onEdit,
}: {
    canManage: boolean;
    onEdit: (service: ServiceItem) => void;
}): AppDataTableColumnDef<ServiceItem>[] {
    return [
        {
            accessorKey: 'name',
            header: 'Service',
            cell: ({ row }) => {
                const service = row.original;
                return (
                    <div className="flex items-center gap-3">
                        <Avatar className="size-9 rounded-lg border border-border">
                            <AvatarImage
                                src={service.image_url ?? undefined}
                                alt={service.name}
                                className="object-cover"
                            />
                            <AvatarFallback className="rounded-lg text-xs">
                                {service.name.slice(0, 2).toUpperCase()}
                            </AvatarFallback>
                        </Avatar>
                        <div className="min-w-0">
                            <p className="truncate font-medium text-foreground">
                                {service.name}
                            </p>
                            <p className="truncate text-xs text-muted-foreground">
                                {service.category_name ?? 'Uncategorized'}
                            </p>
                        </div>
                    </div>
                );
            },
        },
        {
            accessorKey: 'pricing_model',
            header: 'Pricing',
            cell: ({ row }) => (
                <Badge variant="secondary">
                    {PRICING_MODEL_LABELS[row.original.pricing_model] ??
                        row.original.pricing_model}
                </Badge>
            ),
        },
        {
            accessorKey: 'default_duration_minutes',
            header: 'Duration',
            cell: ({ row }) => (
                <span className="text-sm text-muted-foreground tabular-nums">
                    {row.original.default_duration_minutes}m
                    {row.original.min_duration_minutes != null &&
                    row.original.max_duration_minutes != null
                        ? ` (${row.original.min_duration_minutes}–${row.original.max_duration_minutes}m)`
                        : ''}
                </span>
            ),
        },
        {
            id: 'status',
            header: 'Status',
            cell: ({ row }) => (
                <StatusBadge
                    status={row.original.active ? 'active' : 'inactive'}
                />
            ),
        },
        {
            id: 'actions',
            enableSorting: false,
            enableHiding: false,
            header: () => <div className="text-right">Actions</div>,
            cell: ({ row }) => {
                if (!canManage) {
                    return null;
                }
                const service = row.original;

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
                                    onClick={() => onEdit(service)}
                                >
                                    <Pencil className="mr-2 size-4" />
                                    Edit
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem
                                    onClick={() =>
                                        router.patch(
                                            toggleService.url(service.id),
                                            {},
                                            { preserveScroll: true },
                                        )
                                    }
                                >
                                    <Power className="mr-2 size-4" />
                                    {service.active ? 'Disable' : 'Enable'}
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                    variant="destructive"
                                    onClick={() => {
                                        if (
                                            window.confirm(
                                                `Delete "${service.name}"?`,
                                            )
                                        ) {
                                            router.delete(
                                                `/admin/catalog/services/${service.id}`,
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
