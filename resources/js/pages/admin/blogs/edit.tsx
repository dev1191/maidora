import { Head, Link, router, useForm } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import { AppButton } from '@/components/app-button';
import { AppEditor } from '@/components/app-editor';
import { AppInput } from '@/components/app-input';
import { Label } from '@/components/ui/label';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { index as blogsIndex, update as updateBlog } from '@/routes/admin/blogs';

type BlogPost = {
    id: number;
    title: string;
    slug: string;
    excerpt: string | null;
    content: string;
    featured_image: string | null;
    category: string | null;
    status: string;
    published_at: string | null;
};

type Props = {
    blog: BlogPost;
};

export default function AdminBlogsEdit({ blog }: Props) {
    const form = useForm({
        title: blog.title,
        slug: blog.slug,
        excerpt: blog.excerpt ?? '',
        content: blog.content,
        featured_image: blog.featured_image ?? '',
        category: blog.category ?? '',
        status: blog.status,
        published_at: blog.published_at ?? '',
    });

    return (
        <>
            <Head title={`Edit: ${blog.title}`} />

            <div className="max-w-4xl mx-auto flex w-full flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
                    <div className="space-y-1">
                        <Link
                            href={blogsIndex()}
                            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
                        >
                            <ArrowLeft className="mr-1.5 h-3.5 w-3.5" />
                            <span>Blog Posts</span>
                        </Link>
                        <h1 className="text-2xl font-semibold tracking-tight">
                            Edit Blog Post
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Update the details for this blog post.
                        </p>
                    </div>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Post Details</CardTitle>
                        <CardDescription>
                            Make changes and save the blog post.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                form.put(updateBlog.url(blog.id), {
                                    preserveScroll: true,
                                    onSuccess: () => {
                                        router.visit(blogsIndex.url());
                                    },
                                });
                            }}
                            className="space-y-6"
                        >
                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="space-y-1.5">
                                    <Label htmlFor="title">Title</Label>
                                    <AppInput
                                        id="title"
                                        value={form.data.title}
                                        onChange={(e) =>
                                            form.setData(
                                                'title',
                                                e.target.value,
                                            )
                                        }
                                        error={form.errors.title}
                                        required
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <Label htmlFor="slug">Slug</Label>
                                    <AppInput
                                        id="slug"
                                        value={form.data.slug}
                                        onChange={(e) =>
                                            form.setData(
                                                'slug',
                                                e.target.value,
                                            )
                                        }
                                        error={form.errors.slug}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="excerpt">Excerpt</Label>
                                <AppInput
                                    id="excerpt"
                                    value={form.data.excerpt}
                                    onChange={(e) =>
                                        form.setData('excerpt', e.target.value)
                                    }
                                    error={form.errors.excerpt}
                                    placeholder="Short summary of the blog post"
                                />
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="space-y-1.5">
                                    <Label htmlFor="category">Category</Label>
                                    <AppInput
                                        id="category"
                                        value={form.data.category}
                                        onChange={(e) =>
                                            form.setData(
                                                'category',
                                                e.target.value,
                                            )
                                        }
                                        error={form.errors.category}
                                        placeholder="e.g. Home Care Tips"
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <Label htmlFor="status">Status</Label>
                                    <select
                                        id="status"
                                        value={form.data.status}
                                        onChange={(e) =>
                                            form.setData(
                                                'status',
                                                e.target.value,
                                            )
                                        }
                                        className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm"
                                    >
                                        <option value="published">
                                            Published
                                        </option>
                                        <option value="draft">Draft</option>
                                    </select>
                                </div>
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="space-y-1.5">
                                    <Label htmlFor="featured_image">
                                        Featured Image URL
                                    </Label>
                                    <AppInput
                                        id="featured_image"
                                        value={form.data.featured_image}
                                        onChange={(e) =>
                                            form.setData(
                                                'featured_image',
                                                e.target.value,
                                            )
                                        }
                                        error={form.errors.featured_image}
                                        placeholder="https://example.com/image.jpg"
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <Label htmlFor="published_at">
                                        Published At
                                    </Label>
                                    <AppInput
                                        id="published_at"
                                        type="datetime-local"
                                        value={form.data.published_at}
                                        onChange={(e) =>
                                            form.setData(
                                                'published_at',
                                                e.target.value,
                                            )
                                        }
                                        error={form.errors.published_at}
                                    />
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <AppEditor
                                    label="Content"
                                    value={form.data.content}
                                    onChange={(value) =>
                                        form.setData('content', value)
                                    }
                                    error={form.errors.content}
                                />
                            </div>

                            <div className="flex items-center gap-2">
                                <AppButton
                                    type="submit"
                                    disabled={form.processing}
                                >
                                    {form.processing
                                        ? 'Saving...'
                                        : 'Save Changes'}
                                </AppButton>
                                <AppButton asChild variant="outline">
                                    <Link href={blogsIndex()}>Cancel</Link>
                                </AppButton>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}
