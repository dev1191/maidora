import { Head, Link, usePage } from '@inertiajs/react';
import type { CSSProperties } from 'react';

type BlogRow = {
    id: number;
    title: string;
    slug: string;
    excerpt: string | null;
    category: string | null;
    featured_image: string | null;
    author_name: string | null;
    published_at: string | null;
};

type Props = {
    blogs: {
        data: BlogRow[];
        links: Record<string, unknown>;
        meta: Record<string, unknown>;
    };
};

export default function BlogIndex({ blogs }: Props) {
    return (
        <>
            <Head title="Blog" />

            <div className="mx-auto max-w-[1440px] space-y-12 px-4 py-14 sm:px-6 lg:px-12 lg:py-20">
                <div className="max-w-3xl space-y-4">
                    <h1
                        className="hm-enter text-[clamp(2.5rem,4vw,4rem)] font-bold text-foreground"
                        style={{ '--i': 0 } as CSSProperties}
                    >
                        Blog
                    </h1>
                    <p className="hm-enter max-w-[54ch] text-base leading-relaxed text-muted-foreground sm:text-lg">
                        Insights, tips, and stories from the Maidora team.
                    </p>
                </div>

                {blogs.data.length === 0 ? (
                    <div className="rounded-[12px] border border-border bg-secondary/40 p-10 text-center text-sm text-muted-foreground">
                        No blog posts yet.
                    </div>
                ) : (
                    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                        {blogs.data.map((blog, index) => (
                            <div key={blog.id}>
                                <div className="aspect-[16/9] w-full rounded-[12px] border border-border bg-secondary/40 overflow-hidden">
                                    {blog.featured_image ? (
                                        <img
                                            src={blog.featured_image}
                                            alt={blog.title}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                                            No Image
                                        </div>
                                    )}
                                </div>
                                <div className="mt-4 space-y-2">
                                    {blog.category && (
                                        <span className="inline-flex rounded-full bg-primary/10 px-3 py-0.5 text-xs font-semibold text-primary">
                                            {blog.category}
                                        </span>
                                    )}
                                    <Link
                                        href={`/blog/${blog.slug}`}
                                        className="block mt-2 text-xl font-bold text-foreground hover:text-primary"
                                    >
                                        {blog.title}
                                    </Link>
                                    <p className="text-sm leading-relaxed text-muted-foreground line-clamp-3">
                                        {blog.excerpt ?? 'Read more about this topic.'}
                                    </p>
                                    <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
                                        <span>
                                            {blog.author_name ?? 'Maidora Team'}
                                        </span>
                                        <span>•</span>
                                        <span>{blog.published_at ?? ''}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
                {blogs.data.length === 0 ? null : null}
            </div>
        </>
    );
}
