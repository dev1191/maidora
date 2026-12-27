import { Link } from '@inertiajs/react';
import { MoreHorizontal, Pencil, Trash2 } from 'lucide-react';
import type { AppDataTableColumnDef } from '@/components/app-datatable';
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
import { edit as editBlog } from '@/routes/admin/blogs';

export type BlogRow = {
    id: number;
    title: string;
    slug: string;
    excerpt: string | null;
    category: string | null;
    status: string;
    featured_image: string | null;
    author_name: string | null;
    published_at: string | null;
    created_at: string | null;
};

export function createBlogColumns({
    onDelete,
}: {
    onDelete: (blog: BlogRow) => void;
}): AppDataTableColumnDef<BlogRow>[] {
    return [
        {
            accessorKey: 'title',
            header: 'Title',
            cell: ({ row }) => (
                <div className="flex flex-col gap-0.5">
                    <Link
                        href={editBlog(row.original.id)}
                        className="font-medium text-foreground hover:text-primary"
                    >
                        {row.original.title}
                    </Link>
                    <p className="text-xs text-muted-foreground">
                        {row.original.slug}
                    </p>
                </div>
            ),
        },
        {
            accessorKey: 'category',
            header: 'Category',
            cell: ({ row }) => (
                <Badge variant="secondary">
                    {row.original.category ?? 'General'}
                </Badge>
            ),
        },
        {
            accessorKey: 'status',
            header: 'Status',
            cell: ({ row }) => (
                <Badge
                    variant={
                        row.original.status === 'published'
                            ? 'default'
                            : 'secondary'
                    }
                    className="capitalize"
                >
                    {row.original.status}
                </Badge>
            ),
        },
        {
            accessorKey: 'author_name',
            header: 'Author',
            cell: ({ row }) => (
                <span className="text-sm text-muted-foreground">
                    {row.original.author_name ?? '—'}
                </span>
            ),
        },
        {
            accessorKey: 'published_at',
            header: 'Published',
            cell: ({ row }) => (
                <span className="text-sm text-muted-foreground tabular-nums">
                    {row.original.published_at ?? '—'}
                </span>
            ),
        },
        {
            id: 'actions',
            enableSorting: false,
            enableHiding: false,
            header: () => <div className="text-right">Actions</div>,
            cell: ({ row }) => {
                const blog = row.original;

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
                                    <Link href={editBlog(blog.id)}>
                                        <Pencil className="mr-2 size-4" />
                                        Edit
                                    </Link>
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem
                                    variant="destructive"
                                    onClick={() => onDelete(blog)}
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
