import { Head, Link, router } from '@inertiajs/react';
import { Search } from 'lucide-react';
import { type CSSProperties, useEffect, useState } from 'react';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { getBlogImage } from '@/lib/blog-image';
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
    categories?: string[];
    filters?: {
        category?: string;
        search?: string;
    };
};

export default function BlogIndex({
    blogs,
    categories = [],
    filters,
}: Props) {
    const activeCategory = filters?.category || 'all';
    const [search, setSearch] = useState(filters?.search ?? '');

    useEffect(() => {
        const timer = setTimeout(() => {
            if (search === (filters?.search ?? '')) {
                return;
            }

            router.get(
                '/blog',
                {
                    ...(activeCategory !== 'all'
                        ? { category: activeCategory }
                        : {}),
                    ...(search.trim() !== '' ? { search: search.trim() } : {}),
                },
                {
                    preserveState: true,
                    preserveScroll: true,
                    replace: true,
                },
            );
        }, 300);

        return () => clearTimeout(timer);
    }, [search, activeCategory, filters?.search]);

    const handleCategoryChange = (value: string) => {
        router.get(
            '/blog',
            {
                ...(value !== 'all' ? { category: value } : {}),
                ...(search.trim() !== '' ? { search: search.trim() } : {}),
            },
            {
                preserveState: true,
                preserveScroll: true,
                replace: true,
            },
        );
    };

    const [lead, ...rest] = blogs.data;
    const leadImage = lead ? getBlogImage(lead) : null;

    return (
        <div className="blog-page">
            <Head title="Blog" />

            <section className="border-b border-border bg-background">
                <div className="mx-auto max-w-[1440px] px-4 pt-8 pb-12 sm:px-6 lg:px-12 lg:pt-10 lg:pb-12">
                    <div
                        className="hm-enter grid gap-4 border-b border-foreground pb-6 lg:grid-cols-12 lg:items-end lg:gap-8"
                        style={{ '--i': 0 } as CSSProperties}
                    >
                        <h1 className="text-[clamp(3.25rem,7vw,5.5rem)] leading-[0.95] font-bold text-foreground lg:col-span-6">
                            Blog
                        </h1>
                        <p className="max-w-[40ch] text-base leading-relaxed text-muted-foreground sm:text-lg lg:col-span-6 lg:justify-self-end lg:text-right">
                            Insights, tips, and stories from the Maidora team.
                        </p>
                    </div>

                    <div
                        className="hm-enter flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
                        style={{ '--i': 1 } as CSSProperties}
                    >
                        <Tabs
                            value={activeCategory}
                            onValueChange={handleCategoryChange}
                            className="blog-tabs"
                        >
                            <TabsList>
                                <TabsTrigger value="all">All</TabsTrigger>
                                {categories.map((cat) => (
                                    <TabsTrigger key={cat} value={cat}>
                                        {cat}
                                    </TabsTrigger>
                                ))}
                            </TabsList>
                        </Tabs>

                        <div className="relative w-full sm:w-72">
                            <Search
                                aria-hidden="true"
                                className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                            />
                            <Input
                                type="search"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search articles..."
                                aria-label="Search articles"
                                className="blog-search"
                            />
                        </div>
                    </div>

                    {lead && leadImage && (
                        <article className="blog-lead relative grid gap-8 pt-4 lg:grid-cols-12 lg:items-center lg:gap-12 lg:pt-6">
                            <figure className="lg:col-span-7">
                                <div
                                    data-photo-slot="blog-lead"
                                    className="aspect-[16/10] w-full"
                                >
                                    <img
                                        src={leadImage.src}
                                        alt={leadImage.alt}
                                        fetchPriority="high"
                                    />
                                </div>
                            </figure>

                            <div className="space-y-5 lg:col-span-5">
                                <h2 className="text-[clamp(1.75rem,2.2vw,2.25rem)] leading-[1.08] font-bold text-foreground">
                                    <span className="blog-title-link">
                                        {lead.title}
                                    </span>
                                </h2>

                                {lead.excerpt && (
                                    <p className="max-w-[48ch] text-base leading-relaxed text-muted-foreground">
                                        {lead.excerpt}
                                    </p>
                                )}

                                <div className="blog-meta">
                                    {lead.category && (
                                        <span className="blog-tag">
                                            {lead.category}
                                        </span>
                                    )}
                                    <span>
                                        {lead.author_name ?? 'Maidora Team'}
                                    </span>
                                    {lead.published_at && (
                                        <>
                                            <span aria-hidden="true">·</span>
                                            <time dateTime={lead.published_at}>
                                                {lead.published_at}
                                            </time>
                                        </>
                                    )}
                                </div>
                            </div>

                            <Link
                                href={blogShow(lead.slug)}
                                aria-label={`Read ${lead.title}`}
                                className="absolute inset-0 z-10"
                            />
                        </article>
                    )}
                </div>
            </section>

            {blogs.data.length === 0 ? (
                <section className="bg-background">
                    <div className="mx-auto max-w-[1440px] px-4 pt-20 pb-12 sm:px-6 lg:px-12">
                        <div className="border-t border-foreground py-10">
                            <p className="max-w-[52ch] text-base text-muted-foreground">
                                No blog posts yet.
                            </p>
                        </div>
                    </div>
                </section>
            ) : (
                <section className="bg-background">
                    <div className="mx-auto max-w-[1440px] px-4 pt-20 pb-12 sm:px-6 sm:pb-16 lg:px-12">
                        {rest.length > 0 && (
                            <div className="border-t border-foreground">
                                {rest.map((blog) => {
                                    const image = getBlogImage(blog);

                                    return (
                                        <article
                                            key={blog.id}
                                            className="blog-row relative grid gap-5 border-b border-border py-7 sm:grid-cols-12 sm:items-center sm:gap-6"
                                        >
                                            {image && (
                                                <div className="sm:col-span-3">
                                                    <div
                                                        data-photo-slot={`blog-${blog.slug}`}
                                                        className="aspect-[4/3] w-full"
                                                    >
                                                        <img
                                                            src={image.src}
                                                            alt={image.alt}
                                                            loading="lazy"
                                                        />
                                                    </div>
                                                </div>
                                            )}

                                            <div
                                                className={
                                                    image
                                                        ? 'sm:col-span-6'
                                                        : 'sm:col-span-9'
                                                }
                                            >
                                                <h3 className="text-[length:var(--text-title)] leading-[1.18] font-bold text-foreground">
                                                    <span className="blog-title-link">
                                                        {blog.title}
                                                    </span>
                                                </h3>
                                            </div>

                                            <div className="blog-meta sm:col-span-3 sm:flex-col sm:items-end sm:gap-2 sm:text-right">
                                                {blog.category && (
                                                    <span className="blog-tag">
                                                        {blog.category}
                                                    </span>
                                                )}
                                                <span className="flex flex-wrap items-center gap-2 sm:justify-end">
                                                    <span>
                                                        {blog.author_name ??
                                                            'Maidora Team'}
                                                    </span>
                                                    {blog.published_at && (
                                                        <>
                                                            <span aria-hidden="true">
                                                                ·
                                                            </span>
                                                            <time
                                                                dateTime={
                                                                    blog.published_at
                                                                }
                                                            >
                                                                {
                                                                    blog.published_at
                                                                }
                                                            </time>
                                                        </>
                                                    )}
                                                </span>
                                            </div>

                                            <Link
                                                href={blogShow(blog.slug)}
                                                aria-label={`Read ${blog.title}`}
                                                className="absolute inset-0 z-10"
                                            />
                                        </article>
                                    );
                                })}
                            </div>
                        )}

                        {blogs.last_page > 1 && (
                            <nav
                                aria-label="Blog pagination"
                                className="mt-10 flex flex-col gap-4 border-t border-foreground pt-6 sm:flex-row sm:items-center sm:justify-between"
                            >
                                <p className="text-sm text-muted-foreground">
                                    Page {blogs.current_page} of{' '}
                                    {blogs.last_page}
                                </p>
                                <div className="flex flex-wrap items-center gap-2">
                                    {blogs.links.map((link, index) => {
                                        const label = link.label
                                            .replace(/&laquo;/g, '«')
                                            .replace(/&raquo;/g, '»');

                                        if (link.url === null) {
                                            return (
                                                <span
                                                    key={index}
                                                    aria-disabled="true"
                                                    className="blog-pagination-link"
                                                >
                                                    {label}
                                                </span>
                                            );
                                        }

                                        return (
                                            <Link
                                                key={index}
                                                href={link.url}
                                                preserveScroll
                                                aria-current={
                                                    link.active
                                                        ? 'page'
                                                        : undefined
                                                }
                                                className="blog-pagination-link"
                                            >
                                                {label}
                                            </Link>
                                        );
                                    })}
                                </div>
                            </nav>
                        )}
                    </div>
                </section>
            )}
        </div>
    );
}
