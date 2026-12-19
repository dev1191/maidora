import { Link, usePage } from '@inertiajs/react';
import { Menu, MessageSquare, Smartphone, X } from 'lucide-react';
import { useEffect, useState, type PropsWithChildren } from 'react';
import AppLogo from '@/components/app-logo';
import { AppStoreButtons } from '@/components/app-store-buttons';
import { AppearanceSync } from '@/components/appearance-sync';
import { Button } from '@/components/ui/button';
import { useCurrentUrl } from '@/hooks/use-current-url';
import { home } from '@/routes';
import {
    about,
    areas,
    cancellation,
    contact,
    faq,
    howItWorks,
    privacy,
    pricing,
    terms,
} from '@/routes/website';
import { index as blogIndex } from '@/routes/website/blog';

export default function WebsiteLayout({ children }: PropsWithChildren) {
    const { name, tagline } = usePage<{
        name: string;
        tagline: string;
    }>().props;
    const { url } = usePage();
    const { isCurrentUrl } = useCurrentUrl();
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const targets = Array.from(
            document.querySelectorAll<HTMLElement>(
                '.website-shell [data-reveal]',
            ),
        );

        if (targets.length === 0) {
            return;
        }

        if (typeof IntersectionObserver === 'undefined') {
            targets.forEach((el) => el.classList.add('is-visible'));

            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        observer.unobserve(entry.target);
                    }
                }
            },
            { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
        );

        targets.forEach((el) => observer.observe(el));

        return () => observer.disconnect();
    }, [url]);

    useEffect(() => {
        const targets = Array.from(
            document.querySelectorAll<HTMLElement>(
                '.website-shell [data-reveal]',
            ),
        );

        if (targets.length === 0) {
            return;
        }

        if (typeof IntersectionObserver === 'undefined') {
            targets.forEach((el) => el.classList.add('is-visible'));

            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        observer.unobserve(entry.target);
                    }
                }
            },
            { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
        );

        targets.forEach((el) => observer.observe(el));

        return () => observer.disconnect();
    }, [url]);

    const navLinks = [
        { label: 'Pricing', href: pricing() },
        { label: 'Areas', href: areas() },
        { label: 'How It Works', href: howItWorks() },
        { label: 'About', href: about() },
        { label: 'Blog', href: blogIndex() },
        { label: 'FAQ', href: faq() },
    ];

    return (
        <div className="website-shell flex min-h-screen flex-col bg-background text-foreground">
            <AppearanceSync />

            <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-md">
                <div className="bg-foreground text-background">
                    <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 py-2 text-xs sm:px-6 lg:px-12">
                        <span className="truncate font-normal text-background/85">
                            {tagline}
                        </span>
                        <div className="hidden items-center gap-6 sm:flex">
                            <span className="text-background/70">
                                Instant &amp; scheduled home care
                            </span>
                            <Link
                                href={areas()}
                                className="font-semibold text-background underline decoration-primary decoration-2 underline-offset-4 hover:text-primary"
                            >
                                Check service areas
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="mx-auto flex h-18 max-w-[1440px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-12">
                    <Link
                        href={home()}
                        className="flex shrink-0 items-center gap-3 text-foreground"
                    >
                        <AppLogo size="md" />
                    </Link>

                    <nav
                        aria-label="Primary"
                        className="hidden h-full items-center gap-7 lg:flex"
                    >
                        {navLinks.map((item) => {
                            const active = isCurrentUrl(item.href);

                            return (
                                <Link
                                    key={item.label}
                                    href={item.href}
                                    className={`inline-flex h-full items-center border-b-2 text-sm font-normal whitespace-nowrap transition-colors duration-150 ${
                                        active
                                            ? 'border-primary text-foreground'
                                            : 'border-transparent text-muted-foreground hover:text-foreground'
                                    }`}
                                >
                                    {item.label}
                                </Link>
                            );
                        })}
                    </nav>

                    <div className="hidden shrink-0 items-center gap-3 lg:flex">
                        <Button
                            asChild
                            variant="outline"
                            className="h-10 rounded-full px-4 text-sm font-semibold"
                        >
                            <Link href={`${home().url}#download-app`}>
                                <Smartphone className="size-4" />
                                Get the App
                            </Link>
                        </Button>
                        <Button
                            asChild
                            className="h-10 rounded-full bg-foreground px-5 text-sm font-semibold text-background hover:bg-foreground/90"
                        >
                            <Link href={contact()}>
                                <MessageSquare className="size-4" />
                                Get in Touch
                            </Link>
                        </Button>
                    </div>

                    <button
                        type="button"
                        onClick={() => setMobileOpen((open) => !open)}
                        className="inline-flex size-10 items-center justify-center rounded-[10px] border border-border bg-background text-foreground active:scale-95 disabled:pointer-events-none disabled:opacity-50 lg:hidden"
                        aria-label="Toggle navigation menu"
                        aria-expanded={mobileOpen}
                    >
                        {mobileOpen ? (
                            <X className="size-5" />
                        ) : (
                            <Menu className="size-5" />
                        )}
                    </button>
                </div>

                {mobileOpen && (
                    <div className="border-t border-border bg-background px-4 py-4 sm:px-6 lg:hidden">
                        <nav
                            aria-label="Mobile"
                            className="flex flex-col gap-1.5"
                        >
                            {navLinks.map((item) => (
                                <Link
                                    key={item.label}
                                    href={item.href}
                                    onClick={() => setMobileOpen(false)}
                                    className={`rounded-[10px] px-3 py-2 text-sm font-normal ${
                                        isCurrentUrl(item.href)
                                            ? 'bg-secondary text-foreground'
                                            : 'text-muted-foreground hover:text-foreground'
                                    }`}
                                >
                                    {item.label}
                                </Link>
                            ))}
                            <Button
                                asChild
                                className="mt-2 h-11 w-full rounded-full bg-foreground text-sm font-semibold text-background hover:bg-foreground/90"
                            >
                                <Link
                                    href={contact()}
                                    onClick={() => setMobileOpen(false)}
                                >
                                    Get in Touch
                                </Link>
                            </Button>
                        </nav>
                    </div>
                )}
            </header>

            <main className="flex-1">{children}</main>

            <footer className="bg-foreground text-background">
                <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-12 lg:py-20">
                    <div className="flex flex-col gap-8 border-b border-background/15 pb-12 lg:flex-row lg:items-end lg:justify-between">
                        <div className="space-y-3">
                            <div className="flex items-center gap-3">
                                <AppLogo tone="dark" size="lg" />
                            </div>
                            <p className="max-w-md text-sm leading-relaxed text-background/70 sm:text-base">
                                {tagline}
                            </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-3">
                            <AppStoreButtons variant="dark" />
                        </div>
                    </div>

                    <div className="grid gap-10 py-12 sm:grid-cols-3">
                        <div className="space-y-3 text-sm">
                            <p className="font-semibold text-background">
                                Services &amp; Coverage
                            </p>
                            <ul className="space-y-2.5 text-background/70">
                                <li>
                                    <Link
                                        href={pricing()}
                                        className="hover:text-background hover:underline"
                                    >
                                        Hourly Pricing
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href={areas()}
                                        className="hover:text-background hover:underline"
                                    >
                                        Service Areas
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href={howItWorks()}
                                        className="hover:text-background hover:underline"
                                    >
                                        How It Works
                                    </Link>
                                </li>
                            </ul>
                        </div>

                        <div className="space-y-3 text-sm">
                            <p className="font-semibold text-background">
                                Company
                            </p>
                            <ul className="space-y-2.5 text-background/70">
                                <li>
                                    <Link
                                        href={about()}
                                        className="hover:text-background hover:underline"
                                    >
                                        About Us
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href={faq()}
                                        className="hover:text-background hover:underline"
                                    >
                                        FAQ
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href={blogIndex()}
                                        className="hover:text-background hover:underline"
                                    >
                                        Blog
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href={contact()}
                                        className="hover:text-background hover:underline"
                                    >
                                        Contact
                                    </Link>
                                </li>
                            </ul>
                        </div>

                        <div className="space-y-3 text-sm">
                            <p className="font-semibold text-background">
                                Policies
                            </p>
                            <ul className="space-y-2.5 text-background/70">
                                <li>
                                    <Link
                                        href={privacy()}
                                        className="hover:text-background hover:underline"
                                    >
                                        Privacy Policy
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href={terms()}
                                        className="hover:text-background hover:underline"
                                    >
                                        Terms of Service
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href={cancellation()}
                                        className="hover:text-background hover:underline"
                                    >
                                        Cancellation Policy
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="flex flex-col gap-2 border-t border-background/15 pt-6 text-xs text-background/60 sm:flex-row sm:items-center sm:justify-between">
                        <span>
                            {new Date().getFullYear()} {name}
                        </span>
                        <span>Managed home care platform</span>
                    </div>
                </div>
            </footer>
        </div>
    );
}
