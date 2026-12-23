import { Head, Link } from '@inertiajs/react';
import type { CSSProperties } from 'react';
import { AppStoreButtons } from '@/components/app-store-buttons';
import { Button } from '@/components/ui/button';
import { useCurrencyFormat } from '@/lib/currency';
import { contact } from '@/routes/website';

const hourlyDurations = [
    {
        minutes: 60,
        duration: '60 min',
        label: 'Quick Reset',
        detail: 'Ideal for daily sweeping, mopping, and one sink load of dishes.',
    },
    {
        minutes: 90,
        duration: '90 min',
        label: 'Standard Visit',
        detail: 'Covers full-home floor care, dishwashing, and kitchen counter prep.',
    },
    {
        minutes: 120,
        duration: '120 min',
        label: 'Extended Help',
        detail: 'Full chore coverage including laundry folding and deep kitchen tidy-up.',
    },
];

const includedChores = [
    {
        title: 'Floor & Surface Care',
        detail: 'Sweeping, mopping, dusting, and wiping living spaces.',
    },
    {
        title: 'Dishwashing',
        detail: 'Washing, rinsing, and organizing utensils and sink areas.',
    },
    {
        title: 'Laundry & Folding',
        detail: 'Sorting, folding, and organizing everyday clothes.',
    },
    {
        title: 'Kitchen Prep',
        detail: 'Chopping, counter cleanup, and basic meal-prep assistance.',
    },
];

export default function Pricing({ hourlyRate }: { hourlyRate: number }) {
    const formatCurrency = useCurrencyFormat();

    return (
        <>
            <Head title="Hourly Pricing" />

            <div className="mx-auto max-w-[1440px] space-y-16 px-4 py-14 sm:px-6 lg:px-12 lg:py-20">
                <div className="max-w-2xl space-y-4">
                    <h1
                        className="hm-enter text-[clamp(2.25rem,3.6vw,3.5rem)] font-bold text-foreground"
                        style={
                            {
                                '--i': 0,
                                overflowWrap: 'break-word',
                            } as CSSProperties
                        }
                    >
                        Simple Hourly Pricing
                    </h1>
                    <p
                        className="hm-enter max-w-[54ch] text-base leading-relaxed text-muted-foreground sm:text-lg"
                        style={{ '--i': 1 } as CSSProperties}
                    >
                        Book one background-checked Expert by the hour for
                        instant 10–15 minute dispatch or a scheduled slot. No
                        packages or hidden add-ons.
                    </p>
                </div>

                <section
                    data-reveal=""
                    style={{ '--i': 0 } as CSSProperties}
                    className="grid gap-6 md:grid-cols-3"
                >
                    {hourlyDurations.map((tier) => (
                        <div
                            key={tier.duration}
                            className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6"
                        >
                            <div className="space-y-3">
                                <div className="flex items-baseline justify-between gap-2">
                                    <span className="text-sm font-medium text-muted-foreground">
                                        {tier.label}
                                    </span>
                                    <span className="text-sm font-medium text-foreground">
                                        {tier.duration}
                                    </span>
                                </div>
                                <div className="text-4xl font-bold tracking-tight text-foreground">
                                    {formatCurrency(
                                        (tier.minutes / 60) * hourlyRate,
                                    )}
                                </div>
                                <p className="text-sm leading-relaxed text-muted-foreground">
                                    {tier.detail}
                                </p>
                            </div>
                        </div>
                    ))}
                </section>

                <section
                    data-reveal=""
                    style={{ '--i': 1 } as CSSProperties}
                    className="space-y-6 border-t border-border pt-12"
                >
                    <div className="max-w-xl space-y-2">
                        <h2 className="text-2xl font-bold text-foreground">
                            Everything covered in one booking
                        </h2>
                        <p className="text-sm text-muted-foreground">
                            Direct your Expert to focus on any of these chores
                            during your booked time.
                        </p>
                    </div>

                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {includedChores.map((chore) => (
                            <div
                                key={chore.title}
                                className="space-y-2 rounded-xl border border-border bg-card p-5"
                            >
                                <h3 className="text-base font-semibold text-foreground">
                                    {chore.title}
                                </h3>
                                <p className="text-sm leading-relaxed text-muted-foreground">
                                    {chore.detail}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                <section
                    data-reveal=""
                    style={{ '--i': 2 } as CSSProperties}
                    className="flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-border bg-card p-8"
                >
                    <div className="max-w-xl space-y-2">
                        <h2 className="text-xl font-bold text-foreground">
                            Ready to book an Expert?
                        </h2>
                        <p className="text-sm text-muted-foreground">
                            Download the Maidora app for instant dispatch, live
                            arrival tracking, and hour-pack savings.
                        </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                        <AppStoreButtons />
                        <Button asChild variant="outline">
                            <Link href="/#how-it-works">How it works</Link>
                        </Button>
                        <Button asChild variant="ghost">
                            <Link href={contact().url}>Contact us</Link>
                        </Button>
                    </div>
                </section>
            </div>
        </>
    );
}
