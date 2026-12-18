import { Head, Link } from '@inertiajs/react';

type BlogPost = {
    id: number;
    title: string;
    slug: string;
    excerpt: string | null;
    content: string;
    featured_image: string | null;
    category: string | null;
    author_name: string | null;
    published_at: string | null;
    created_at: string | null;
};

type Props = {
    blog: BlogPost;
};

export default function BlogShow({ blog }: Props) {
    return (
        <>
            <Head title={blog.title} />

            <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col gap-6 p-4 md:p-6">
                <nav className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                    <Link
                        href="/blog"
                        className="text-sm text-muted-foreground hover:text-primary"
                    >
                        Back to Blog
                    </Link>
                </nav>
                <div className="grid gap-8 lg:grid-cols-12">
                    <article className="lg:col-span-8">
                        <div className="flex items-start gap-4">
                            {blog.featured_image ? (
                                <div className="h-32 w-48 flex-shrink-0 overflow-hidden rounded-lg border border-border">
                                    <img
                                        src={blog.featured_image}
                                        alt={blog.title}
                                        className="h-full w-full object-cover"
                                    />
                                </div>
                            ) : (
                                <div className="flex h-32 w-48 items-center justify-center rounded-lg border border-border bg-secondary/40">
                                    <span className="text-sm text-muted-foreground">
                                        No Image
                                    </span>
                                </div>
                            )}
                            <div className="min-w-0 flex-1">
                                {blog.category && (
                                    <span className="inline-flex rounded-full bg-primary/10 px-3 py-0.5 text-xs font-semibold text-primary">
                                        {blog.category}
                                    </span>
                                )}
                                <h1 className="text-[clamp(2rem,3vw,3rem)] font-bold text-foreground">
                                    {blog.title}
                                </h1>
                                <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                                    <span>
                                        {blog.author_name ?? 'Maidora Team'}
                                    </span>
                                    <span>•</span>
                                    <span>{blog.published_at ?? ''}</span>
                                </div>
                            </div>
                        </div>

                        <div className="prose prose-lg dark:prose-invert mt-8 max-w-none">
                            <div
                                dangerouslySetInnerHTML={{
                                    __html: blog.content,
                                }}
                            />
                        </div>
                    </article>

                    <aside className="hidden lg:col-span-4 lg:block">
                        <div className="sticky top-8">
                            <div className="rounded-lg border border-border bg-secondary/40 p-6">
                                <h3 className="mb-4 text-sm font-semibold tracking-wider text-muted-foreground uppercase">
                                    About this post
                                </h3>
                                <div className="space-y-3">
                                    <p className="text-sm text-foreground">
                                        {blog.excerpt ??
                                            'No excerpt available.'}
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                        <span className="inline-flex rounded-full bg-secondary/50 px-3 py-0.5 text-xs text-muted-foreground">
                                            {blog.published_at ?? ''}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </>
    );
}
