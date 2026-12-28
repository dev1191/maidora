import { router } from '@inertiajs/react';
import { MoreHorizontal, Pencil, Power, Trash2 } from 'lucide-react';
import { StatusBadge } from '@/components/admin/status-badge';
import type { AppDataTableColumnDef } from '@/components/app-datatable';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { toggle as toggleCategory } from '@/routes/admin/catalog/categories';
import type { CategoryItem } from './category';

export function createCategoryColumns({
    canManage,
    onEdit,
}: {
    canManage: boolean;
    onEdit: (category: CategoryItem) => void;
}): AppDataTableColumnDef<CategoryItem>[] {
    return [
        {
            accessorKey: 'name',
            header: 'Category',
            cell: ({ row }) => {
                const category = row.original;
                return (
                    <div className="flex items-center gap-3">
                        <Avatar className="size-9 rounded-lg border border-border">
                            <AvatarImage
                                src={category.image_url ?? undefined}
                                alt={category.name}
                                className="object-cover"
                            />
                            <AvatarFallback className="rounded-lg text-xs">
                                {category.name.slice(0, 2).toUpperCase()}
                            </AvatarFallback>
                        </Avatar>
                        <div className="min-w-0">
                            <p className="truncate font-medium text-foreground">
                                {category.name}
                            </p>
                            <p className="truncate text-xs text-muted-foreground">
                                {category.slug}
                            </p>
                        </div>
                    </div>
                );
            },
        },
        {
            accessorKey: 'services_count',
            header: 'Services',
            cell: ({ row }) => (
                <span className="text-sm text-muted-foreground tabular-nums">
                    {row.original.services_count}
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
                const category = row.original;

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
                                    onClick={() => onEdit(category)}
                                >
                                    <Pencil className="mr-2 size-4" />
                                    Edit
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem
                                    onClick={() =>
                                        router.patch(
                                            toggleCategory.url(category.id),
                                            {},
                                            { preserveScroll: true },
                                        )
                                    }
                                >
                                    <Power className="mr-2 size-4" />
                                    {category.active ? 'Disable' : 'Enable'}
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                    variant="destructive"
                                    onClick={() => {
                                        if (
                                            window.confirm(
                                                `Delete "${category.name}"?`,
                                            )
                                        ) {
                                            router.delete(
                                                `/admin/catalog/categories/${category.id}`,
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
