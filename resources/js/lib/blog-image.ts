export type BlogImage = {
    src: string;
    alt: string;
};

type BlogImageSource = {
    slug: string;
    category: string | null;
    featured_image: string | null;
    title: string;
};

const fallbackImages: Array<{
    keywords: string[];
    src: string;
    alt: string;
}> = [
    {
        keywords: ['refer'],
        src: '/images/ironing-and-folding.jpg',
        alt: 'Neatly folded stacks of shirts and linens on a wooden table',
    },
    {
        keywords: ['inside-the-maidora-app', 'app'],
        src: '/images/hero-home-care.jpg',
        alt: 'Bright apartment living and dining room with a linen sofa and a city view',
    },
    {
        keywords: ['home-cleaning-services', 'packages'],
        src: '/images/deep-home-cleaning.jpg',
        alt: 'Sunlit living room with a linen sofa, coffee table, and open windows',
    },
    {
        keywords: ['service-packs', 'repeat-home-cleaning'],
        src: '/images/bathroom-care.jpg',
        alt: 'Light bathroom with a wood vanity, folded towels, and a white basin',
    },
    {
        keywords: ['area', 'coverage'],
        src: '/images/sofa-and-carpet-cleaning.jpg',
        alt: 'Sunlit living room with a fabric sofa, woven rug, and coffee table',
    },
    {
        keywords: ['service'],
        src: '/images/deep-home-cleaning.jpg',
        alt: 'Sunlit living room with a linen sofa, coffee table, and open windows',
    },
    {
        keywords: ['coupon', 'offer'],
        src: '/images/kitchen-care.jpg',
        alt: 'Clean kitchen counter with folded towels, a cutting board, and a sink',
    },
    {
        keywords: ['book', 'guide'],
        src: '/images/hero-home-care.jpg',
        alt: 'Bright apartment living and dining room with a linen sofa and a city view',
    },
];

export function getBlogImage(blog: BlogImageSource): BlogImage | null {
    if (blog.featured_image) {
        return {
            src: blog.featured_image,
            alt: blog.title,
        };
    }

    const key = `${blog.slug} ${blog.category ?? ''}`.toLowerCase();
    const match = fallbackImages.find((image) =>
        image.keywords.some((keyword) => key.includes(keyword)),
    );

    return match ? { src: match.src, alt: match.alt } : null;
}
