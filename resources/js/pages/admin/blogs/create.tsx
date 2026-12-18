import { Head, Link, router, useForm } from '@inertiajs/react';
import { ArrowLeft, Plus } from 'lucide-react';
import { AppButton } from '@/components/app-button';
import { AppInput } from '@/components/app-input';
import { AppEditor } from '@/components/app-editor';
import { Label } from '@/components/ui/label';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { create as createBlog, index as blogsIndex, store as storeBlog } from '@/routes/admin/blogs';

export default function AdminBlogsCreate() {
    const form = useForm({
        title: '',
        slug: '',
        excerpt: '',
        content: '',
        featured_image: '',
        category: '',
        status: 'published',
        published_at: '',
    });

    return (
        <>
            <Head title="New Blog Post" />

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
                            New Blog Post
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Create a new blog post for your website.
                        </p>
                    </div>
                </div>

                <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
                    <Card className="lg:col-span-8">
                        <CardHeader>
                            <CardTitle>Post Details</CardTitle>
                            <CardDescription>
                                Write your blog post content below.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <form
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    form.post(storeBlog.url(), {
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
                                            form.setData(
                                                'excerpt',
                                                e.target.value,
                                            )
                                        }
                                        error={form.errors.excerpt}
                                        placeholder="Short summary of the blog post"
                                    />
                                </div>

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
                                        <option value="published">Published</option>
                                        <option value="draft">Draft</option>
                                    </select>
                                </div>

                                <div className="space-y-1.5">
                                    <Label htmlFor="featured_image">Featured Image URL</Label>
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
                                            ? 'Publishing...'
                                            : 'Publish Post'}
                                    </AppButton>
                                </div>
                            </form>
                        </CardContent>
                    </Card>

                    <Card className="lg:col-span-4">
                        <CardHeader>
                            <CardTitle>Preview</CardTitle>
                            <CardDescription>
                                How your post will appear.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="p-4">
                            <div className="space-y-4">
                                <div className="flex items-start gap-4">
                                    <div className="flex-shrink-0">
                                        <div className="w-16 h-16 rounded-lg border border-border bg-secondary/40 flex items-center justify-center">
                                            <Plus className="h-8 w-8 text-muted-foreground" />
                                        </div>
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <p className="font-semibold text-foreground truncate">
                                            {form.data.title ||
                                            'Blog Post Title'}
                                        </p>
                                        <p className="text-sm text-muted-foreground truncate">
                                            {form.data.category || 'Category'}
                                        </p>
                                    </div>
                                </div>
                                <div className="prose prose-sm max-w-none">
                                    {form.data.content || (
                                        <p className="text-muted-foreground italic">
                                            Your content will appear here...
                                        </p>
                                    )}
                                </div>
                                <div className="text-xs text-muted-foreground">
                                    Published: {new Date().toLocaleDateString()}
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </>
    );
}
