import { Head, Link, router } from '@inertiajs/react';
import { Plus, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { AppAlertDialog } from '@/components/app-alert-dialog';
import { AppButton } from '@/components/app-button';
import { AppDataTable } from '@/components/app-datatable';
import { AppSelect } from '@/components/app-select';
import type { PaginatedResponse } from '@/components/tables/data-table-pagination';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
    create as createBlog,
    destroy as destroyBlog,
} from '@/routes/admin/blogs';
import { type BlogRow, createBlogColumns } from './partials/blog-columns';

type Props = {
    blogs?: PaginatedResponse<BlogRow>;
};

export default function AdminBlogsIndex({ blogs }: Props) {
    const [search, setSearch] = useState('');
    const [status, setStatus] = useState('all');
    const [deleteTarget, setDeleteTarget] = useState<BlogRow | null>(null);
    const [deleting, setDeleting] = useState(false);

    const filteredBlogs = useMemo(() => {
        const rows = blogs?.data ?? [];
        const query = search.trim().toLowerCase();

        return rows.filter((blog) => {
            if (status !== 'all' && blog.status !== status) {
                return false;
            }
            if (query === '') {
                return true;
            }
            return (
                blog.title.toLowerCase().includes(query) ||
                blog.slug.toLowerCase().includes(query) ||
                (blog.category ?? '').toLowerCase().includes(query) ||
                (blog.author_name ?? '').toLowerCase().includes(query)
            );
        });
    }, [blogs?.data, search, status]);

    const handleConfirmDelete = () => {
        if (!deleteTarget) {
            return;
        }

        setDeleting(true);
        router.delete(destroyBlog(deleteTarget.id).url, {
            preserveScroll: true,
            onSuccess: () => setDeleteTarget(null),
            onFinish: () => setDeleting(false),
        });
    };

    const columns = useMemo(
        () => createBlogColumns({ onDelete: setDeleteTarget }),
        [],
    );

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
                                <Plus className="mr-1.5 size-3.5" />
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
                            data={filteredBlogs}
                            paginated={blogs}
                            emptyMessage="No blog posts yet. Create your first post."
                            toolbar={
                                <div className="flex flex-wrap items-center gap-2">
                                    <div className="relative w-64">
                                        <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                                        <Input
                                            placeholder="Search title, slug, or author..."
                                            value={search}
                                            onChange={(e) =>
                                                setSearch(e.target.value)
                                            }
                                            className="h-10 rounded-[10px] pl-9"
                                        />
                                    </div>
                                    <AppSelect
                                        containerClassName="w-40"
                                        value={status}
                                        onValueChange={setStatus}
                                        placeholder="All statuses"
                                        options={[
                                            {
                                                value: 'all',
                                                label: 'All statuses',
                                            },
                                            {
                                                value: 'published',
                                                label: 'Published',
                                            },
                                            {
                                                value: 'draft',
                                                label: 'Draft',
                                            },
                                        ]}
                                    />
                                </div>
                            }
                        />
                    </CardContent>
                </Card>
            </div>

            <AppAlertDialog
                open={deleteTarget !== null}
                onOpenChange={(open) => {
                    if (!open) {
                        setDeleteTarget(null);
                    }
                }}
                title="Delete Blog Post"
                description={
                    deleteTarget
                        ? `Are you sure you want to delete "${deleteTarget.title}"? This action cannot be undone.`
                        : undefined
                }
                loading={deleting}
                onConfirm={handleConfirmDelete}
            />
        </>
    );
}
