import { Head, Link } from '@inertiajs/react';
import type { CSSProperties } from 'react';
import { getBlogImage } from '@/lib/blog-image';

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
    const image = getBlogImage(blog);

    return (
        <div className="blog-page">
            <Head title={blog.title} />

            <article>
                <header className="border-b border-border bg-background">
                    <div className="mx-auto max-w-[1440px] px-4 pt-6 pb-10 sm:px-6 lg:px-12 lg:pt-8 lg:pb-12">
                        <Link
                            href="/blog"
                            className="blog-back-link hm-enter"
                            style={{ '--i': 0 } as CSSProperties}
                        >
                            Back to Blog
                        </Link>

                        <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
                            <div className="space-y-5 lg:col-span-5">
                                <h1
                                    className="hm-enter text-[clamp(2.25rem,3.2vw,3.5rem)] leading-[1.02] font-bold text-foreground"
                                    style={{ '--i': 1 } as CSSProperties}
                                >
                                    {blog.title}
                                </h1>

                                <div
                                    className="hm-enter blog-meta"
                                    style={{ '--i': 2 } as CSSProperties}
                                >
                                    {blog.category && (
                                        <span className="blog-tag">
                                            {blog.category}
                                        </span>
                                    )}
                                    <span>
                                        {blog.author_name ?? 'Maidora Team'}
                                    </span>
                                    {blog.published_at && (
                                        <>
                                            <span aria-hidden="true">·</span>
                                            <time dateTime={blog.published_at}>
                                                {blog.published_at}
                                            </time>
                                        </>
                                    )}
                                </div>
                            </div>

                            {image && (
                                <figure
                                    className="hm-enter lg:col-span-7"
                                    style={{ '--i': 2 } as CSSProperties}
                                >
                                    <div
                                        data-photo-slot="blog-featured"
                                        className="aspect-[4/3] w-full shadow-xs"
                                    >
                                        <img
                                            src={image.src}
                                            alt={image.alt}
                                            fetchPriority="high"
                                        />
                                    </div>
                                </figure>
                            )}
                        </div>
                    </div>
                </header>

                <div className="mx-auto max-w-[1440px] px-4 pt-16 pb-16 sm:px-6 lg:grid lg:grid-cols-12 lg:gap-12 lg:px-12 lg:pt-20 lg:pb-24">
                    <div
                        className="article-prose lg:col-span-8"
                        dangerouslySetInnerHTML={{ __html: blog.content }}
                    />

                    <aside className="mt-12 lg:col-span-3 lg:col-start-10 lg:mt-0">
                        <div className="blog-aside lg:sticky lg:top-28">
                            <h3>About this post</h3>
                            <p>
                                {blog.excerpt ?? 'No excerpt available.'}
                            </p>
                            {blog.published_at && (
                                <p className="blog-aside-date">
                                    Published{' '}
                                    <time dateTime={blog.published_at}>
                                        {blog.published_at}
                                    </time>
                                </p>
                            )}
                        </div>
                    </aside>
                </div>
            </article>
        </div>
    );
}
