import { Head, Link } from '@inertiajs/react';
import type { CSSProperties } from 'react';
import { AppStoreButtons } from '@/components/app-store-buttons';
import { Button } from '@/components/ui/button';
import {
    contact,
    faq,
    howItWorks,
    services as servicesRoute,
} from '@/routes/website';
import { show as showService } from '@/routes/website/services';

type FaqItem = {
    id: number;
    category: string | null;
    question: string;
    answer: string;
};

type ServiceSummary = {
    id: number;
    name: string;
    slug: string;
    description: string | null;
    default_duration_minutes: number;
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

const standards = [
    {
        code: '01',
        title: 'Verified Professionals',
        state: 'Vetted',
        detail: 'Identity checks, document review, and service-level approval before onboarding.',
    },
    {
        code: '02',
        title: 'Instant or Scheduled',
        state: 'Live dispatch',
        detail: 'Request immediate dispatch or reserve a future slot that fits your routine.',
    },
    {
        code: '03',
        title: 'Upfront Pricing',
        state: 'Fixed scope',
        detail: 'See base package rates, add-ons, and exact totals before confirming.',
    },
    {
        code: '04',
        title: 'App-First Coordination',
        state: 'OTP & tracking',
        detail: 'OTP login, live worker arrival tracking, and support inside the mobile apps.',
    },
];

const steps = [
    {
        num: '01',
        title: 'Choose Service',
        body: 'Pick a package and any add-ons in the mobile app.',
    },
    {
        num: '02',
        title: 'Upfront Quote',
        body: 'Review total duration and price before confirming.',
    },
    {
        num: '03',
        title: 'Smart Dispatch',
        body: 'Nearby vetted professionals receive and accept your booking.',
    },
    {
        num: '04',
        title: 'Care & Support',
        body: 'Checklist-backed execution and transparent payment.',
    },
];

export default function Home({
    faqs = [],
    services = [],
}: {
    faqs?: FaqItem[];
    services?: ServiceSummary[];
}) {
    return (
        <>
            <Head title="Home" />

            <section className="border-b border-border bg-secondary/75 py-10 sm:py-14 lg:py-16">
                <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-12">
                    <div className="space-y-6 lg:col-span-5">
                        <h1
                            className="hm-enter text-[clamp(2.5rem,4.4vw,4.25rem)] font-bold text-foreground"
                            style={{ '--i': 0 } as CSSProperties}
                        >
                            Trusted home care, ready when you are.
                        </h1>
                        <p
                            className="hm-enter max-w-[50ch] text-base leading-relaxed text-muted-foreground sm:text-lg"
                            style={{ '--i': 1 } as CSSProperties}
                        >
                            Vetted cleaning professionals for instant or
                            scheduled home care with upfront pricing.
                        </p>
                        <div
                            className="hm-enter flex flex-wrap items-center gap-3 pt-1"
                            style={{ '--i': 2 } as CSSProperties}
                        >
                            <Button
                                asChild
                                className="h-11 rounded-[10px] px-6 text-sm font-semibold"
                            >
                                <Link href={servicesRoute()}>
                                    Explore Services
                                </Link>
                            </Button>
                            <Button
                                asChild
                                variant="outline"
                                className="h-11 rounded-[10px] bg-background px-6 text-sm font-semibold"
                            >
                                <Link href={howItWorks()}>How It Works</Link>
                            </Button>
                        </div>

                        <div id="download-app" className="space-y-2.5 pt-2">
                            <p className="text-xs font-medium text-muted-foreground">
                                Book instantly on our Flutter mobile apps
                            </p>
                            <AppStoreButtons />
                        </div>
                    </div>

                    <figure
                        className="hm-enter lg:col-span-7"
                        style={{ '--i': 2 } as CSSProperties}
                    >
                        <div
                            data-photo-slot="hero"
                            className="aspect-[16/11] w-full shadow-sm"
                        >
                            <img
                                src="/images/hero-home-care.jpg"
                                alt="Sunlit modern apartment living and dining room cared for by Maidora"
                                fetchPriority="high"
                            />
                        </div>
                    </figure>
                </div>
            </section>

            {services.length > 0 && (
                <section className="border-b border-border bg-background py-16 sm:py-20">
                    <div className="mx-auto max-w-[1440px] space-y-10 px-4 sm:px-6 lg:px-12">
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                            <div className="space-y-2">
                                <h2 className="text-[clamp(2rem,2.6vw,3rem)] font-bold text-foreground">
                                    Home care packages
                                </h2>
                                <p className="max-w-[52ch] text-base text-muted-foreground">
                                    Fixed-duration cleaning packages with clear
                                    scope and upfront pricing.
                                </p>
                            </div>
                            <Link
                                href={servicesRoute()}
                                className="text-sm font-semibold text-foreground underline decoration-primary decoration-2 underline-offset-4 hover:text-primary"
                            >
                                View all services
                            </Link>
                        </div>

                        <div className="grid gap-6 md:grid-cols-3">
                            {services.map((service, index) => {
                                const imageSrc =
                                    service.image_url ??
                                    getServiceImage(service.slug);

                                return (
                                    <Link
                                        key={service.id}
                                        href={showService(service.slug)}
                                        data-reveal=""
                                        style={
                                            {
                                                '--i': index,
                                            } as CSSProperties
                                        }
                                        className="group flex flex-col justify-between overflow-hidden rounded-[12px] border border-border bg-secondary/45 transition-colors duration-150 hover:border-primary/50 hover:bg-secondary/75"
                                    >
                                        <div>
                                            {imageSrc && (
                                                <div
                                                    data-photo-slot={`home-service-${service.slug}`}
                                                    className="aspect-[16/10] w-full rounded-none outline-none"
                                                >
                                                    <img
                                                        src={imageSrc}
                                                        alt={service.name}
                                                    />
                                                </div>
                                            )}
                                            <div className="space-y-3 p-6">
                                                <span className="num inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                                                    {
                                                        service.default_duration_minutes
                                                    }{' '}
                                                    mins
                                                </span>
                                                <h3 className="text-xl font-bold text-foreground group-hover:text-primary">
                                                    {service.name}
                                                </h3>
                                                {service.description && (
                                                    <p className="text-sm leading-relaxed text-muted-foreground">
                                                        {service.description}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                        <span className="border-t border-border px-6 py-4 text-sm font-semibold text-foreground underline decoration-primary decoration-2 underline-offset-4">
                                            View package
                                        </span>
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                </section>
            )}

            <section className="bg-secondary/35 py-16 sm:py-24 lg:py-28">
                <div className="mx-auto grid max-w-[1440px] items-start gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-12">
                    <figure className="lg:col-span-5">
                        <div
                            data-photo-slot="standards"
                            className="aspect-[4/5] w-full"
                        >
                            <img
                                src="/images/kitchen-care.jpg"
                                alt="Clean modern kitchen countertop and neatly folded towels"
                            />
                        </div>
                    </figure>

                    <div className="space-y-8 lg:col-span-7">
                        <div className="space-y-3">
                            <h2 className="text-[clamp(2rem,2.6vw,3rem)] font-bold text-foreground">
                                What every visit includes
                            </h2>
                            <p className="max-w-[54ch] text-base leading-relaxed text-muted-foreground">
                                Every booking runs on verified professionals,
                                clear arrival windows, and fixed-scope pricing.
                            </p>
                        </div>

                        <div className="ruled">
                            {standards.map((item) => (
                                <div
                                    key={item.code}
                                    className="grid gap-3 py-5 sm:grid-cols-12 sm:items-baseline"
                                >
                                    <span className="num text-xs font-medium text-muted-foreground sm:col-span-1">
                                        {item.code}
                                    </span>
                                    <div className="space-y-1 sm:col-span-8">
                                        <h3 className="text-lg font-semibold text-foreground">
                                            {item.title}
                                        </h3>
                                        <p className="text-sm leading-relaxed text-muted-foreground">
                                            {item.detail}
                                        </p>
                                    </div>
                                    <div className="sm:col-span-3 sm:text-right">
                                        <span className="inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                                            {item.state}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className="border-t border-border bg-background py-16 sm:py-24">
                <div className="mx-auto max-w-[1440px] space-y-12 px-4 sm:px-6 lg:px-12">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                        <div className="space-y-2">
                            <h2 className="text-[clamp(2rem,2.6vw,3rem)] font-bold text-foreground">
                                Simple from booking to completion
                            </h2>
                            <p className="max-w-[52ch] text-base text-muted-foreground">
                                Four structured stages from selecting a package
                                to verified completion.
                            </p>
                        </div>
                        <Link
                            href={howItWorks()}
                            className="text-sm font-semibold text-foreground underline decoration-primary decoration-2 underline-offset-4 hover:text-primary"
                        >
                            Full process
                        </Link>
                    </div>

                    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                        {steps.map((item, index) => (
                            <div
                                key={item.num}
                                data-reveal=""
                                style={{ '--i': index } as CSSProperties}
                                className="space-y-3 border-t border-foreground pt-5"
                            >
                                <span className="num block text-2xl font-bold text-primary">
                                    {item.num}
                                </span>
                                <h3 className="text-lg font-semibold text-foreground">
                                    {item.title}
                                </h3>
                                <p className="text-sm leading-relaxed text-muted-foreground">
                                    {item.body}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {faqs.length > 0 && (
                <section className="border-t border-border bg-secondary/40 py-16 sm:py-24">
                    <div className="mx-auto max-w-[1440px] space-y-10 px-4 sm:px-6 lg:px-12">
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                            <h2 className="text-[clamp(2rem,2.6vw,3rem)] font-bold text-foreground">
                                Common questions
                            </h2>
                            <Link
                                href={faq()}
                                className="text-sm font-semibold text-foreground underline decoration-primary decoration-2 underline-offset-4 hover:text-primary"
                            >
                                View all questions
                            </Link>
                        </div>

                        <div className="ruled">
                            {faqs.slice(0, 4).map((item) => (
                                <div
                                    key={item.id}
                                    className="grid gap-3 py-6 md:grid-cols-12"
                                >
                                    <h3 className="text-base font-semibold text-foreground md:col-span-5">
                                        {item.question}
                                    </h3>
                                    <p className="text-sm leading-relaxed text-muted-foreground md:col-span-7">
                                        {item.answer}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            <section className="border-t border-border bg-background py-16 sm:py-20">
                <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-12">
                    <div className="space-y-2">
                        <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
                            Need a custom home care plan?
                        </h2>
                        <p className="max-w-[54ch] text-sm leading-relaxed text-muted-foreground sm:text-base">
                            Reach out to our operations team for service area
                            inquiries, recurring schedules, or partnership
                            questions.
                        </p>
                    </div>
                    <Button
                        asChild
                        className="h-11 shrink-0 rounded-[10px] px-6 text-sm font-semibold"
                    >
                        <Link href={contact()}>Contact Support</Link>
                    </Button>
                </div>
            </section>
        </>
    );
}
