import { Head, Link, router, useForm } from '@inertiajs/react';
import { ArrowLeft, Send } from 'lucide-react';
import { useState } from 'react';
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
    store as storeBlog,
} from '@/routes/admin/blogs';

function slugify(value: string): string {
    return value
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9\s-]/g, '')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-');
}

export default function AdminBlogsCreate() {
    const [slugTouched, setSlugTouched] = useState(false);

    const form = useForm({
        title: '',
        slug: '',
        excerpt: '',
        content: '',
        featured_image: null as File | string | null,
        category: '',
        status: 'published',
        published_at: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        form.post(storeBlog.url(), {
            preserveScroll: true,
            onSuccess: () => {
                router.visit(blogsIndex.url());
            },
        });
    };

    return (
        <>
            <Head title="New Blog Post" />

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
                            New Blog Post
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Draft, format, and publish an article for the
                            website.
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
                            <Send className="mr-1.5 size-3.5" />
                            {form.processing ? 'Saving...' : 'Save Post'}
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
                                    placeholder="e.g. 5 Ways to Keep Your Kitchen Spotless"
                                    value={form.data.title}
                                    onChange={(e) => {
                                        const nextTitle = e.target.value;
                                        form.setData((prev) => ({
                                            ...prev,
                                            title: nextTitle,
                                            slug: slugTouched
                                                ? prev.slug
                                                : slugify(nextTitle),
                                        }));
                                    }}
                                    error={form.errors.title}
                                    required
                                />
                                <AppInput
                                    id="slug"
                                    label="Slug"
                                    placeholder="5-ways-to-keep-your-kitchen-spotless"
                                    value={form.data.slug}
                                    onChange={(e) => {
                                        setSlugTouched(true);
                                        form.setData('slug', e.target.value);
                                    }}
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
                                    Cover image URL for cards and article
                                    header.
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
