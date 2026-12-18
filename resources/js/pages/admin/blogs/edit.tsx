import { Head, Link, router, useForm } from '@inertiajs/react';
import { ArrowLeft, Save } from 'lucide-react';
import { AppButton } from '@/components/app-button';
import { AppDatePicker } from '@/components/app-date-picker';
import { AppEditor } from '@/components/app-editor';
import { AppInput } from '@/components/app-input';
import { AppSelect } from '@/components/app-select';
import { AppUploader } from '@/components/app-uploader';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import {
    index as blogsIndex,
    update as updateBlog,
} from '@/routes/admin/blogs';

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
        _method: 'put' as const,
        title: blog.title,
        slug: blog.slug,
        excerpt: blog.excerpt ?? '',
        content: blog.content,
        featured_image: (blog.featured_image ?? null) as File | string | null,
        category: blog.category ?? '',
        status: blog.status,
        published_at: blog.published_at ?? '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        form.post(updateBlog(blog.id).url, {
            preserveScroll: true,
            onSuccess: () => {
                router.visit(blogsIndex.url());
            },
        });
    };

    return (
        <>
            <Head title={`Edit: ${blog.title}`} />

            <form
                onSubmit={handleSubmit}
                className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 p-4 md:p-6"
            >
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
                    <div className="space-y-1.5">
                        <Link
                            href={blogsIndex()}
                            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                        >
                            <ArrowLeft className="size-3.5" />
                            <span>Blog Posts</span>
                        </Link>
                        <h1 className="text-2xl font-semibold tracking-tight">
                            Edit Blog Post
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Update article content, publishing status, or cover
                            image.
                        </p>
                    </div>
                    <div className="flex items-center gap-2">
                        <AppButton asChild variant="outline" size="sm">
                            <Link href={blogsIndex()}>Cancel</Link>
                        </AppButton>
                        <AppButton
                            type="submit"
                            size="sm"
                            disabled={form.processing}
                        >
                            <Save className="mr-1.5 size-3.5" />
                            {form.processing ? 'Saving...' : 'Save Changes'}
                        </AppButton>
                    </div>
                </div>

                <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
                    <Card className="lg:col-span-8">
                        <CardHeader>
                            <CardTitle>Article Content</CardTitle>
                            <CardDescription>
                                Headline, URL slug, summary, and body copy.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-5">
                            <div className="grid gap-4 sm:grid-cols-2">
                                <AppInput
                                    id="title"
                                    label="Title"
                                    value={form.data.title}
                                    onChange={(e) =>
                                        form.setData('title', e.target.value)
                                    }
                                    error={form.errors.title}
                                    required
                                />
                                <AppInput
                                    id="slug"
                                    label="Slug"
                                    value={form.data.slug}
                                    onChange={(e) =>
                                        form.setData('slug', e.target.value)
                                    }
                                    error={form.errors.slug}
                                    required
                                />
                            </div>

                            <AppInput
                                id="excerpt"
                                label="Excerpt"
                                placeholder="Short summary shown in blog cards and search previews"
                                value={form.data.excerpt}
                                onChange={(e) =>
                                    form.setData('excerpt', e.target.value)
                                }
                                error={form.errors.excerpt}
                            />

                            <div className="space-y-2">
                                <span className="text-sm font-medium">
                                    Content
                                </span>
                                <AppEditor
                                    value={form.data.content}
                                    onChange={(value) =>
                                        form.setData('content', value)
                                    }
                                />
                                {form.errors.content && (
                                    <p className="text-sm text-destructive">
                                        {form.errors.content}
                                    </p>
                                )}
                            </div>
                        </CardContent>
                    </Card>

                    <div className="flex flex-col gap-6 lg:col-span-4">
                        <Card>
                            <CardHeader>
                                <CardTitle>Publishing</CardTitle>
                                <CardDescription>
                                    Visibility, category, and schedule.
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <AppSelect
                                    id="status"
                                    label="Status"
                                    value={form.data.status}
                                    onValueChange={(value) =>
                                        form.setData('status', value)
                                    }
                                    options={[
                                        {
                                            value: 'published',
                                            label: 'Published',
                                        },
                                        { value: 'draft', label: 'Draft' },
                                    ]}
                                    error={form.errors.status}
                                />

                                <AppInput
                                    id="category"
                                    label="Category"
                                    placeholder="e.g. Cleaning Tips"
                                    value={form.data.category}
                                    onChange={(e) =>
                                        form.setData('category', e.target.value)
                                    }
                                    error={form.errors.category}
                                />

                                <AppDatePicker
                                    label="Publish Date (Optional)"
                                    value={form.data.published_at}
                                    onChange={(value) =>
                                        form.setData('published_at', value)
                                    }
                                    error={form.errors.published_at}
                                    clearable
                                />
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle>Featured Image</CardTitle>
                                <CardDescription>
                                    Cover image for cards and article header.
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <AppUploader
                                    id="featured_image"
                                    variant="image"
                                    value={form.data.featured_image}
                                    onChange={(file) =>
                                        form.setData('featured_image', file)
                                    }
                                    onRemove={() =>
                                        form.setData('featured_image', null)
                                    }
                                    error={form.errors.featured_image}
                                />
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </form>
        </>
    );
}
