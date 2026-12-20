import { Link, usePage } from '@inertiajs/react';
import { Menu, X } from 'lucide-react';
import {
    useEffect,
    useState,
    type CSSProperties,
    type PropsWithChildren,
} from 'react';
import AppLogo from '@/components/app-logo';
import { AppStoreButtons } from '@/components/app-store-buttons';
import { AppearanceSync } from '@/components/appearance-sync';
import { useCurrentUrl } from '@/hooks/use-current-url';
import { home } from '@/routes';
import {
    about,
    areas,
    cancellation,
    contact,
    faq,
    pricing,
    privacy,
    terms,
} from '@/routes/website';
import { index as blogIndex } from '@/routes/website/blog';

const layoutTokens = {
    '--hm-bg': 'var(--background)',
    '--hm-surface': 'var(--secondary)',
    '--hm-ink': 'var(--foreground)',
    '--hm-muted': 'var(--muted-foreground)',
    '--hm-accent': 'var(--primary)',
    '--hm-accent-ink': 'var(--primary-foreground)',
    '--hm-line': 'var(--border)',
} as CSSProperties;

export default function WebsiteLayout({ children }: PropsWithChildren) {
    const { name, tagline } = usePage<{
        name: string;
        tagline: string;
    }>().props;
    const { url } = usePage();
    const { isCurrentUrl } = useCurrentUrl();
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        setMobileOpen(false);
    }, [url]);

    const navLinks = [
        { label: 'Pricing', href: pricing() },
        { label: 'Areas', href: areas() },
        { label: 'FAQ', href: faq() },
        { label: 'About', href: about() },
        { label: 'Blog', href: blogIndex() },
        { label: 'Contact', href: contact() },
    ];

    return (
        <div
            style={layoutTokens}
            className="flex min-h-screen flex-col overflow-x-clip bg-[var(--hm-bg)] text-[var(--hm-ink)]"
        >
            <AppearanceSync />

            {/* Header */}
            <header className="sticky top-0 z-40 border-b border-[var(--hm-line)] bg-[var(--hm-bg)]/95 backdrop-blur-sm">
                <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-12">
                    <Link
                        href={home()}
                        className="flex items-center gap-2.5 text-[var(--hm-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hm-accent)]"
                    >
                        <AppLogo />
                    </Link>

                    <nav className="hidden items-center gap-7 lg:flex">
                        {navLinks.map((item) => {
                            const active = isCurrentUrl(item.href);
                            return (
                                <Link
                                    key={item.label}
                                    href={item.href}
                                    className={`text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hm-accent)] ${
                                        active
                                            ? 'text-[var(--hm-ink)] underline underline-offset-4'
                                            : 'text-[var(--hm-muted)] hover:text-[var(--hm-ink)]'
                                    }`}
                                >
                                    {item.label}
                                </Link>
                            );
                        })}
                    </nav>

                    <div className="hidden items-center gap-3 lg:flex">
                        <Link
                            href={pricing()}
                            className="inline-flex items-center justify-center rounded-full bg-[var(--hm-accent)] px-5 py-2 text-sm font-semibold text-[var(--hm-accent-ink)] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hm-accent)]"
                        >
                            Book an hour
                        </Link>
                    </div>

                    <button
                        type="button"
                        onClick={() => setMobileOpen((prev) => !prev)}
                        aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                        className="inline-flex items-center justify-center rounded-lg p-2 text-[var(--hm-ink)] hover:bg-[var(--hm-surface)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hm-accent)] lg:hidden"
                    >
                        {mobileOpen ? (
                            <X className="h-5 w-5" />
                        ) : (
                            <Menu className="h-5 w-5" />
                        )}
                    </button>
                </div>
            </header>

            {mobileOpen && (
                <div className="fixed inset-x-0 top-16 bottom-0 z-50 flex flex-col justify-between overflow-y-auto border-t border-[var(--hm-line)] bg-[var(--hm-bg)] px-4 py-6 sm:px-6 lg:hidden">
                    <nav
                        aria-label="Mobile navigation"
                        className="divide-y divide-[var(--hm-line)] border-y border-[var(--hm-line)]"
                    >
                        {navLinks.map((item) => {
                            const active = isCurrentUrl(item.href);
                            return (
                                <Link
                                    key={item.label}
                                    href={item.href}
                                    className={`flex items-center justify-between py-4 text-lg font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hm-accent)] ${
                                        active
                                            ? 'text-[var(--hm-accent)]'
                                            : 'text-[var(--hm-ink)] hover:text-[var(--hm-accent)]'
                                    }`}
                                >
                                    <span>{item.label}</span>
                                    {active && (
                                        <span className="text-xs font-medium text-[var(--hm-muted)]">
                                            Current
                                        </span>
                                    )}
                                </Link>
                            );
                        })}
                    </nav>

                    <div className="space-y-4 pt-6">
                        <Link
                            href={pricing()}
                            className="inline-flex w-full items-center justify-center rounded-full bg-[var(--hm-accent)] px-6 py-3.5 text-base font-semibold text-[var(--hm-accent-ink)] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hm-accent)]"
                        >
                            Book an hour
                        </Link>
                        <div className="flex justify-center">
                            <AppStoreButtons />
                        </div>
                    </div>
                </div>
            )}

            {/* Main Content */}
            <main className="flex-1">{children}</main>

            {/* Footer */}
            <footer className="border-t border-[var(--hm-line)] bg-[var(--hm-surface)] text-[var(--hm-ink)]">
                <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-12 lg:py-16">
                    <div className="grid gap-10 md:grid-cols-12">
                        <div className="space-y-4 md:col-span-5">
                            <Link
                                href={home()}
                                className="inline-flex items-center gap-2"
                            >
                                <AppLogo />
                            </Link>
                            <p className="max-w-[38ch] text-sm leading-relaxed text-[var(--hm-muted)]">
                                {tagline ||
                                    'Instant hourly home-help at your door in 10–15 minutes.'}
                            </p>
                            <div className="pt-1">
                                <AppStoreButtons />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
                            <div className="space-y-3">
                                <p className="text-sm font-semibold text-[var(--hm-ink)]">
                                    Service
                                </p>
                                <ul className="space-y-2.5 text-sm text-[var(--hm-muted)]">
                                    <li>
                                        <Link
                                            href={pricing()}
                                            className="hover:text-[var(--hm-ink)] hover:underline"
                                        >
                                            Hourly Pricing
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            href={areas()}
                                            className="hover:text-[var(--hm-ink)] hover:underline"
                                        >
                                            Service areas
                                        </Link>
                                    </li>
                                </ul>
                            </div>

                            <div className="space-y-3">
                                <p className="text-sm font-semibold text-[var(--hm-ink)]">
                                    Company
                                </p>
                                <ul className="space-y-2.5 text-sm text-[var(--hm-muted)]">
                                    <li>
                                        <Link
                                            href={about()}
                                            className="hover:text-[var(--hm-ink)] hover:underline"
                                        >
                                            About
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            href={blogIndex()}
                                            className="hover:text-[var(--hm-ink)] hover:underline"
                                        >
                                            Blog
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            href={faq()}
                                            className="hover:text-[var(--hm-ink)] hover:underline"
                                        >
                                            FAQ
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            href={contact()}
                                            className="hover:text-[var(--hm-ink)] hover:underline"
                                        >
                                            Contact
                                        </Link>
                                    </li>
                                </ul>
                            </div>

                            <div className="space-y-3">
                                <p className="text-sm font-semibold text-[var(--hm-ink)]">
                                    Policies
                                </p>
                                <ul className="space-y-2.5 text-sm text-[var(--hm-muted)]">
                                    <li>
                                        <Link
                                            href={privacy()}
                                            className="hover:text-[var(--hm-ink)] hover:underline"
                                        >
                                            Privacy
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            href={terms()}
                                            className="hover:text-[var(--hm-ink)] hover:underline"
                                        >
                                            Terms
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            href={cancellation()}
                                            className="hover:text-[var(--hm-ink)] hover:underline"
                                        >
                                            Cancellation
                                        </Link>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--hm-line)] pt-6 text-xs text-[var(--hm-muted)]">
                        <span>{name}</span>
                        <span>Hourly-only instant home-help</span>
                    </div>
                </div>

                <div
                    aria-hidden="true"
                    className="pointer-events-none overflow-hidden px-4 py-4 select-none sm:px-6 lg:px-12"
                >
                    <p className="w-full truncate text-center text-[clamp(5.5rem,24vw,22rem)] leading-[0.9] font-bold tracking-tighter text-[var(--hm-ink)] opacity-15">
                        {name}
                    </p>
                </div>
            </footer>
        </div>
    );
}
