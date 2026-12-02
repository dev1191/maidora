import { Head, Link } from '@inertiajs/react';
import type { CSSProperties } from 'react';
import {
    Bath,
    Clock,
    Home,
    Shirt,
    Sofa,
    Sparkles,
    UtensilsCrossed,
} from 'lucide-react';
import { AppStoreButtons } from '@/components/app-store-buttons';
import { Button } from '@/components/ui/button';
import { contact } from '@/routes/website';
import { show } from '@/routes/website/services';

type ServiceItem = {
    id: number;
    name: string;
    slug: string;
    description: string | null;
    category_name: string | null;
    default_duration_minutes: number;
    starting_price: string | number | null;
    currency: string;
    image_url?: string | null;
};

function getServiceImage(slug: string): string | null {
    if (slug.includes('kitchen')) {
        return '/images/kitchen-care.jpg';
    }

    if (slug.includes('bath')) {
        return '/images/bathroom-care.jpg';
    }

    if (slug.includes('home')) {
        return '/images/hero-home-care.jpg';
    }

    return null;
}

function ServiceIcon({ slug, name }: { slug: string; name: string }) {
    const key = `${slug} ${name}`.toLowerCase();

    if (key.includes('kitchen') || key.includes('dish')) {
        return <UtensilsCrossed className="size-5 shrink-0 text-primary" />;
    }

    if (key.includes('bath') || key.includes('washroom')) {
        return <Bath className="size-5 shrink-0 text-primary" />;
    }

    if (
        key.includes('sofa') ||
        key.includes('living') ||
        key.includes('carpet')
    ) {
        return <Sofa className="size-5 shrink-0 text-primary" />;
    }

    if (key.includes('laundry') || key.includes('iron')) {
        return <Shirt className="size-5 shrink-0 text-primary" />;
    }

    if (
        key.includes('deep') ||
        key.includes('express') ||
        key.includes('clean')
    ) {
        return <Sparkles className="size-5 shrink-0 text-primary" />;
    }

    return <Home className="size-5 shrink-0 text-primary" />;
}

export default function ServicesIndex({
    services = [],
}: {
    services?: ServiceItem[];
}) {
    return (
        <>
            <Head title="Services" />

            <section className="border-b border-border bg-secondary/50 py-12 sm:py-16">
                <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-12">
                    <div className="space-y-5 lg:col-span-7">
                        <h1
                            className="hm-enter text-[clamp(2.25rem,3.6vw,3.5rem)] font-bold text-foreground"
                            style={{ '--i': 0 } as CSSProperties}
                        >
                            Focused home care packages
                        </h1>
                        <p
                            className="hm-enter max-w-[54ch] text-base leading-relaxed text-muted-foreground sm:text-lg"
                            style={{ '--i': 1 } as CSSProperties}
                        >
                            Every service includes clear scope, transparent
                            duration, and upfront pricing calculated for your
                            service zone in the mobile app.
                        </p>
                        <div
                            className="hm-enter"
                            style={{ '--i': 2 } as CSSProperties}
                        >
                            <AppStoreButtons className="pt-1" />
                        </div>
                    </div>

                    <figure
                        className="hm-enter lg:col-span-5"
                        style={{ '--i': 2 } as CSSProperties}
                    >
                        <div
                            data-photo-slot="services-hero"
                            className="aspect-[16/10] w-full shadow-xs"
                        >
                            <img
                                src="/images/kitchen-care.jpg"
                                alt="Spotless modern kitchen countertop and folded towels"
                            />
                        </div>
                    </figure>
                </div>
            </section>

            <div className="mx-auto max-w-[1440px] space-y-14 px-4 py-14 sm:px-6 lg:px-12 lg:py-20">
                {services.length === 0 ? (
                    <div className="rounded-[12px] border border-border bg-secondary/40 p-10 text-center text-sm text-muted-foreground">
                        Services are being updated. Please check back shortly.
                    </div>
                ) : (
                    <div className="grid gap-8 md:grid-cols-3">
                        {services.map((service, index) => {
                            const imageSrc =
                                service.image_url ??
                                getServiceImage(service.slug);

                            return (
                                <div
                                    key={service.id}
                                    data-reveal=""
                                    style={{ '--i': index } as CSSProperties}
                                    data-reveal=""
                                    style={{ '--i': index } as CSSProperties}
                                    className="flex flex-col justify-between overflow-hidden rounded-[12px] border border-border bg-background"
                                >
                                    <div>
                                        {imageSrc && (
                                            <div
                                                data-photo-slot={`service-${service.slug}`}
                                                className="aspect-[16/10] w-full rounded-none outline-none"
                                            >
                                                <img
                                                    src={imageSrc}
                                                    alt={service.name}
                                                />
                                            </div>
                                        )}

                                        <div className="space-y-3 p-6">
                                            <div className="flex flex-wrap items-center justify-between gap-2">
                                                <span className="num inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                                                    <Clock className="size-3.5" />
                                                    {
                                                        service.default_duration_minutes
                                                    }{' '}
                                                    mins
                                                </span>
                                                {service.category_name && (
                                                    <span className="text-xs font-medium text-muted-foreground">
                                                        {service.category_name}
                                                    </span>
                                                )}
                                            </div>

                                            <div className="flex items-center gap-2.5">
                                                <ServiceIcon
                                                    slug={service.slug}
                                                    name={service.name}
                                                />
                                                <h2 className="text-xl font-bold text-foreground">
                                                    {service.name}
                                                </h2>
                                            </div>

                                            {service.description && (
                                                <p className="text-sm leading-relaxed text-muted-foreground">
                                                    {service.description}
                                                </p>
                                            )}
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between border-t border-border px-6 py-4">
                                        <span className="num text-sm font-semibold text-foreground">
                                            {service.starting_price !== null
                                                ? `From ${service.currency} ${service.starting_price}`
                                                : 'App quote'}
                                        </span>
                                        <Button
                                            asChild
                                            variant="outline"
                                            className="h-9 rounded-[10px] px-4 text-xs font-semibold"
                                        >
                                            <Link href={show(service.slug)}>
                                                View package
                                            </Link>
                                        </Button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}

                <div className="flex flex-col gap-5 rounded-[12px] border border-border bg-secondary/40 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
                    <p className="text-sm text-muted-foreground sm:text-base">
                        Need custom commercial or launch-zone information?
                    </p>
                    <Button
                        asChild
                        className="h-11 shrink-0 rounded-[10px] px-6 text-sm font-semibold"
                    >
                        <Link href={contact()}>Ask Our Team</Link>
                    </Button>
                </div>
            </div>
        </>
    );
}
