import { Head, Link, router } from '@inertiajs/react';
import { Edit, Plus } from 'lucide-react';
import { AppButton } from '@/components/app-button';
import { DataTablePagination } from '@/components/tables/data-table-pagination';
import { Badge } from '@/components/ui/badge';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { create as createBlog, destroy as destroyBlog, edit as editBlog } from '@/routes/admin/blogs';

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
    blogs: {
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

                <div className="grid gap-4 sm:grid-cols-12 lg:grid-cols-12">
                    <Card className="lg:col-span-12">
                        <CardHeader>
                            <CardTitle>All Blog Posts</CardTitle>
                            <CardDescription>
                                Manage all blog posts across the platform.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="p-0">
                            <div className="overflow-x-auto">
                                <table className="w-full text-left text-sm">
                                    <thead className="border-b border-border text-xs text-muted-foreground uppercase">
                                        <tr>
                                            <th className="px-4 py-3">Title</th>
                                            <th className="px-4 py-3">Category</th>
                                            <th className="px-4 py-3">Status</th>
                                            <th className="px-4 py-3">Author</th>
                                            <th className="px-4 py-3">Published</th>
                                            <th className="px-4 py-3 text-right">
                                                Actions
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-border">
                                        {blogPosts.data.length === 0 ? (
                                            <tr>
                                                <td
                                                    className="px-4 py-8 text-center text-sm text-muted-foreground"
                                                    colSpan={6}
                                                >
                                                    No blog posts yet. Create
                                                    your first post.
                                                </td>
                                            </tr>
                                        ) : (
                                            blogPosts.data.map((blog) => (
                                                <tr key={blog.id}>
                                                    <td className="px-4 py-4">
                                                        <div className="flex flex-col gap-0.5">
                                                            <Link
                                                                href={editBlog(
                                                                    blog.id,
                                                                )}
                                                                className="font-medium text-foreground hover:text-primary"
                                                            >
                                                                {blog.title}
                                                            </Link>
                                                            <p className="text-xs text-muted-foreground">
                                                                {blog.slug}
                                                            </p>
                                                        </div>
                                                    </td>
                                                    <td className="px-4 py-4">
                                                        <Badge variant="secondary">
                                                            {blog.category ??
                                                                'General'}
                                                        </Badge>
                                                    </td>
                                                    <td className="px-4 py-4">
                                                        <Badge
                                                            variant={
                                                                blog.status ===
                                                                'published'
                                                                    ? 'default'
                                                                    : 'secondary'
                                                            }
                                                            className="capitalize"
                                                        >
                                                            {blog.status}
                                                        </Badge>
                                                    </td>
                                                    <td className="px-4 py-4 text-sm text-muted-foreground">
                                                        {blog.author_name ??
                                                            '—'}
                                                    </td>
                                                    <td className="px-4 py-4 text-sm text-muted-foreground">
                                                        {blog.published_at ??
                                                            '—'}
                                                    </td>
                                                    <td className="px-4 py-4">
                                                        <div className="flex items-center justify-end gap-2">
                                                            <AppButton
                                                                asChild
                                                                size="sm"
                                                                variant="outline"
                                                            >
                                                                <Link
                                                                    href={editBlog(
                                                                        blog.id,
                                                                    )}
                                                                >
                                                                    <Edit className="mr-1.5 h-3.5 w-3.5" />
                                                                    Edit
                                                                </Link>
                                                            </AppButton>
                                                            <AppButton
                                                                type="button"
                                                                size="sm"
                                                                variant="destructive"
                                                                onClick={() =>
                                                                    handleDelete(
                                                                        blog,
                                                                    )
                                                                }
                                                            >
                                                                Delete
                                                            </AppButton>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </CardContent>
                        {blogPosts.total > 0 && (
                            <div className="border-t border-border px-4 pb-4">
                                <DataTablePagination
                                    paginated={blogPosts}
                                />
                            </div>
                        )}
                    </Card>
                </div>
            </div>
        </>
    );
}
