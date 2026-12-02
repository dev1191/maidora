import { Link } from '@inertiajs/react';
import { ArrowLeft, CalendarCheck, MapPin, ShieldCheck } from 'lucide-react';
import AppLogoIcon from '@/components/app-logo-icon';
import { Badge } from '@/components/ui/badge';
import { home } from '@/routes';
import type { AuthLayoutProps } from '@/types';

const PORTAL_CAPABILITIES = [
    {
        icon: MapPin,
        title: 'Live Dispatch & Zones',
        description:
            'Assign verified workers across active coverage areas and geofences.',
    },
    {
        icon: CalendarCheck,
        title: 'Catalog & Pricing',
        description:
            'Configure services, packages, add-ons, and zone pricing rules.',
    },
    {
        icon: ShieldCheck,
        title: 'Passkey & 2FA Security',
        description:
            'Protected by hardware passkeys and two-factor authentication.',
    },
];

export default function AuthSplitLayout({
    children,
    title,
    description,
}: AuthLayoutProps) {
    return (
        <div className="grid min-h-svh bg-background lg:grid-cols-12">
            <aside className="relative hidden flex-col justify-between overflow-hidden bg-primary p-10 text-primary-foreground lg:col-span-5 lg:flex">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,color-mix(in_srgb,var(--primary-foreground)_16%,transparent),transparent_58%)]"
                />
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,color-mix(in_srgb,var(--primary-foreground)_7%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_srgb,var(--primary-foreground)_7%,transparent)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)] bg-[size:36px_36px]"
                />

                <div className="relative z-10 flex items-center justify-between gap-3">
                    <Link
                        href={home()}
                        className="inline-flex items-center gap-2.5 rounded-md font-semibold tracking-tight text-primary-foreground focus-visible:ring-2 focus-visible:ring-primary-foreground/60 focus-visible:outline-none active:scale-[0.98]"
                    >
                        <span className="flex size-9 items-center justify-center rounded-lg border border-primary-foreground/20 bg-primary-foreground/10">
                            <AppLogoIcon className="size-5 fill-current text-primary-foreground" />
                        </span>
                        <span className="text-lg">Maidora</span>
                    </Link>
                    <Badge
                        variant="outline"
                        className="border-primary-foreground/25 bg-primary-foreground/10 text-primary-foreground"
                    >
                        Admin & Staff Portal
                    </Badge>
                </div>

                <div className="relative z-10 space-y-8">
                    <div className="space-y-3">
                        <h2 className="text-3xl font-semibold tracking-tight text-primary-foreground">
                            Operations & dispatch console.
                        </h2>
                        <p className="max-w-sm text-sm leading-relaxed text-primary-foreground/80">
                            Manage bookings, live worker dispatch, service
                            zones, and platform configuration from one
                            workspace.
                        </p>
                    </div>

                    <div className="space-y-3">
                        {PORTAL_CAPABILITIES.map((item) => {
                            const Icon = item.icon;

                            return (
                                <div
                                    key={item.title}
                                    className="flex items-start gap-3.5 rounded-xl border border-primary-foreground/15 bg-primary-foreground/8 p-3.5"
                                >
                                    <div className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-primary-foreground/20 bg-primary-foreground/12 text-primary-foreground">
                                        <Icon className="size-4" />
                                    </div>
                                    <div className="space-y-0.5">
                                        <p className="text-sm font-medium text-primary-foreground">
                                            {item.title}
                                        </p>
                                        <p className="text-xs leading-relaxed text-primary-foreground/75">
                                            {item.description}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                <div className="relative z-10 flex items-center justify-between gap-4 border-t border-primary-foreground/15 pt-6 text-xs text-primary-foreground/75">
                    <span>
                        Authorized super admins, managers, and staff only.
                    </span>
                    <Link
                        href={home()}
                        className="inline-flex items-center gap-1.5 rounded-md font-medium text-primary-foreground hover:text-primary-foreground/80 focus-visible:ring-2 focus-visible:ring-primary-foreground/60 focus-visible:outline-none active:scale-[0.98]"
                    >
                        <ArrowLeft className="size-3.5" />
                        <span>Back to website</span>
                    </Link>
                </div>
            </aside>

            <main className="flex flex-col justify-center bg-secondary/35 px-6 py-10 sm:px-10 lg:col-span-7">
                <div className="mx-auto w-full max-w-md space-y-6 rounded-2xl border border-border bg-background p-7 shadow-xs sm:p-8">
                    <div className="flex items-center justify-between lg:hidden">
                        <Link
                            href={home()}
                            className="inline-flex items-center gap-2 rounded-md font-semibold text-foreground focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.98]"
                        >
                            <span className="flex size-8 items-center justify-center rounded-lg border border-border bg-secondary">
                                <AppLogoIcon className="size-4 fill-current text-primary" />
                            </span>
                            <span>Maidora</span>
                        </Link>
                        <Link
                            href={home()}
                            className="inline-flex items-center gap-1 rounded-md text-xs font-medium text-muted-foreground hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.98]"
                        >
                            <ArrowLeft className="size-3.5" />
                            <span>Website</span>
                        </Link>
                    </div>

                    <div className="space-y-1.5 border-b border-border pb-5">
                        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
                            {title}
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            {description}
                        </p>
                    </div>

                    {children}
                </div>
            </main>
        </div>
    );
}
