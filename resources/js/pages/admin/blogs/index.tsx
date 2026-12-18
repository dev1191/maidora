import { Head, Link, router } from '@inertiajs/react';
import { Edit, Plus } from 'lucide-react';
import { AppButton } from '@/components/app-button';
import {
    AppDataTable,
    type AppDataTableColumnDef,
} from '@/components/app-datatable';
import { Badge } from '@/components/ui/badge';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import {
    create as createBlog,
    destroy as destroyBlog,
    edit as editBlog,
} from '@/routes/admin/blogs';

type BlogRow = {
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

type Props = {
    blogs?: {
        data: BlogRow[];
        links: { url: string | null; label: string; active: boolean }[];
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
        from: number | null;
        to: number | null;
    };
};

export default function AdminBlogsIndex({ blogs: blogPosts }: Props) {
    const handleDelete = (blog: BlogRow) => {
        if (!window.confirm(`Delete "${blog.title}"?`)) {
            return;
        }

        router.delete(destroyBlog(blog.id).url, {
            preserveScroll: true,
        });
    };

    const columns: AppDataTableColumnDef<BlogRow>[] = [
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
                <span className="text-sm text-muted-foreground">
                    {row.original.published_at ?? '—'}
                </span>
            ),
        },
        {
            id: 'actions',
            header: () => <div className="text-right">Actions</div>,
            cell: ({ row }) => (
                <div className="flex items-center justify-end gap-2">
                    <AppButton asChild size="sm" variant="outline">
                        <Link href={editBlog(row.original.id)}>
                            <Edit className="mr-1 h-3.5 w-3.5" />
                            Edit
                        </Link>
                    </AppButton>
                    <AppButton
                        size="sm"
                        variant="destructive"
                        onClick={() => handleDelete(row.original)}
                    >
                        Delete
                    </AppButton>
                </div>
            ),
        },
    ];

    return (
        <>
            <Head title="Blog Posts" />

            <div className="max-w-8xl mx-auto flex w-full flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
                    <div className="space-y-1">
                        <h1 className="text-2xl font-semibold tracking-tight">
                            Blog Posts
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Manage blog posts for the website.
                        </p>
                    </div>
                    <div className="flex items-center gap-2">
                        <AppButton asChild size="sm">
                            <Link href={createBlog()}>
                                <Plus className="mr-1.5 h-3.5 w-3.5" />
                                New Post
                            </Link>
                        </AppButton>
                    </div>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>All Blog Posts</CardTitle>
                        <CardDescription>
                            Manage all blog posts across the platform.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <AppDataTable
                            columns={columns}
                            data={blogPosts?.data ?? []}
                            paginated={blogPosts}
                            emptyMessage="No blog posts yet. Create your first post."
                        />
                    </CardContent>
                </Card>
            </div>
        </>
    );
}
