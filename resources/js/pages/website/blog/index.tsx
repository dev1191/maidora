import { Head, Link } from '@inertiajs/react';
import type { CSSProperties } from 'react';
import { DataTablePagination } from '@/components/tables/data-table-pagination';
import { show as blogShow } from '@/routes/website/blog';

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
        links: { url: string | null; label: string; active: boolean }[];
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
        from: number | null;
        to: number | null;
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
                    <div className="space-y-8">
                        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                            {blogs.data.map((blog) => (
                                <div key={blog.id}>
                                    <div className="aspect-[16/9] w-full overflow-hidden rounded-[12px] border border-border bg-secondary/40">
                                        {blog.featured_image ? (
                                            <img
                                                src={blog.featured_image}
                                                alt={blog.title}
                                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                            />
                                        ) : (
                                            <div className="flex h-full w-full items-center justify-center text-muted-foreground">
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
                                            href={blogShow(blog.slug)}
                                            className="mt-2 block text-xl font-bold text-foreground hover:text-primary"
                                        >
                                            {blog.title}
                                        </Link>
                                        <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                                            {blog.excerpt ??
                                                'Read more about this topic.'}
                                        </p>
                                        <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
                                            <span>
                                                {blog.author_name ??
                                                    'Maidora Team'}
                                            </span>
                                            <span>•</span>
                                            <span>
                                                {blog.published_at ?? ''}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        {blogs.last_page > 1 && (
                            <DataTablePagination paginated={blogs} />
                        )}
                    </div>
                )}
            </div>
        </>
    );
}
