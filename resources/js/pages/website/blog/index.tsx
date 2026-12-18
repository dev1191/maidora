import { Head, Link, router } from '@inertiajs/react';
import { Search } from 'lucide-react';
import { type CSSProperties, useEffect, useState } from 'react';
import { DataTablePagination } from '@/components/tables/data-table-pagination';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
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

                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <Tabs
                        value={activeCategory}
                        onValueChange={handleCategoryChange}
                    >
                        <TabsList className="flex-wrap">
                            <TabsTrigger value="all">All</TabsTrigger>
                            {categories.map((cat) => (
                                <TabsTrigger key={cat} value={cat}>
                                    {cat}
                                </TabsTrigger>
                            ))}
                        </TabsList>
                    </Tabs>

                    <div className="relative w-full sm:w-72">
                        <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            type="search"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search articles..."
                            className="pl-9"
                        />
                    </div>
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
