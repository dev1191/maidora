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
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    create as createBlog,
    destroy as destroyBlog,
    index,
} from '@/routes/admin/blogs';
import { type BlogRow, createBlogColumns } from './partials/blog-columns';

type Props = {
    blogs: PaginatedResponse<BlogRow>;
    filters: {
        search: string;
        status: string;
    };
};

export default function AdminBlogsIndex({ blogs, filters }: Props) {
    const [search, setSearch] = useState(filters.search);
    const [status, setStatus] = useState(filters.status);
    const [deleteTarget, setDeleteTarget] = useState<BlogRow | null>(null);
    const [deleting, setDeleting] = useState(false);
    const [tableLoading, setTableLoading] = useState(false);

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

    const applyFilters = (nextSearch = search, nextStatus = status) => {
        setTableLoading(true);
        router.get(
            index.url({
                query: {
                    search: nextSearch || undefined,
                    status: nextStatus || undefined,
                },
            }),
            {},
            {
                preserveState: true,
                replace: true,
                onSuccess: () => setTableLoading(false),
                onError: () => setTableLoading(false),
            },
        );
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
                            data={blogs.data}
                            paginated={blogs}
                            emptyMessage="No blog posts yet. Create your first post."
                            loading={tableLoading}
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
                                        onValueChange={(value) => {
                                            setStatus(value);
                                            applyFilters(search, value);
                                        }}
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
                                    <Button
                                        type="button"
                                        size="sm"
                                        variant="secondary"
                                        onClick={() =>
                                            applyFilters(search, status)
                                        }
                                    >
                                        Filter
                                    </Button>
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
