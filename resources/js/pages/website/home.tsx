import { Head, Link } from '@inertiajs/react';
import { useState } from 'react';
import { AppStoreButtons } from '@/components/app-store-buttons';
import {
    areas as areasRoute,
    contact as contactRoute,
    faq as faqRoute,
    pricing as pricingRoute,
} from '@/routes/website';

type FaqItem = {
    id: number;
    category: string | null;
    question: string;
    answer: string;
};

const defaultDurationOptions = [
    {
        minutes: 60,
        label: '60 min',
        multiplier: 1,
        note: 'Daily sweep, mop, and one sink load of dishes.',
    },
    {
        minutes: 90,
        label: '90 min',
        multiplier: 1.45,
        note: 'Full-home floor care, dishwashing, and counter prep.',
    },
    {
        minutes: 120,
        label: '120 min',
        multiplier: 1.9,
        note: 'Extended chores including laundry folding and kitchen tidy.',
    },
];

const timeline = [
    {
        time: '00:00',
        stage: 'Request',
        detail: 'Pick your hours and confirm your address.',
    },
    {
        time: '00:45',
        stage: 'Matched',
        detail: 'A nearby verified helper accepts your booking.',
    },
    {
        time: '05:00',
        stage: 'On the way',
        detail: 'Track live arrival in the app with an exact ETA.',
    },
    {
        time: '10–15 min',
        stage: 'Arrived',
        detail: 'Share your 4-digit start OTP at the door.',
    },
];

const howItWorksSteps = [
    {
        number: '01',
        title: 'Pick your hours',
        detail: 'Choose 60, 90, or 120 minutes and confirm your address for instant dispatch or a scheduled slot.',
    },
    {
        number: '02',
        title: 'Matched in under a minute',
        detail: 'A nearby background-checked helper accepts. If they cannot make it, Maidora automatically reassigns.',
    },
    {
        number: '03',
        title: 'Share OTP & start',
        detail: 'Track live arrival, share your 4-digit start OTP at the door, and direct your helper across chores.',
    },
];

const chores = [
    {
        index: '01',
        name: 'Cleaning',
        detail: 'Sweeping, mopping, dusting, and surface wipe-downs.',
    },
    {
        index: '02',
        name: 'Dishwashing',
        detail: 'Utensils, sink cleanup, and drying rack organization.',
    },
    {
        index: '03',
        name: 'Laundry',
        detail: 'Sorting, folding, and putting away everyday clothes.',
    },
    {
        index: '04',
        name: 'Kitchen prep',
        detail: 'Vegetable chopping, counter prep, and post-cook tidy-up.',
    },
];

export default function Home({
    faqs = [],
    hourlyRate = 199,
    currencySymbol = '₹',
}: {
    faqs?: FaqItem[];
    hourlyRate?: number;
    currencySymbol?: string;
}) {
    const [selectedMinutes, setSelectedMinutes] = useState<number>(60);
    const durationOptions = defaultDurationOptions.map((tier) => ({
        ...tier,
        price: `${currencySymbol}${Math.round(hourlyRate * tier.multiplier)}`,
    }));
    const activeTier =
        durationOptions.find((t) => t.minutes === selectedMinutes) ??
        durationOptions[0];

    return (
        <>
            <Head title="Instant Home-Help in 10–15 Minutes" />

            {/* 1. Hero: Booking starts here, with the request-to-doorbell timeline */}
            <section className="border-b border-[var(--hm-line)]">
                <div className="mx-auto grid max-w-[1440px] gap-12 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-12 lg:py-20">
                    <div className="flex flex-col justify-between space-y-8 lg:col-span-7">
                        <div className="space-y-5">
                            <h1
                                className="min-w-0 text-[clamp(2.5rem,4.6vw,4.25rem)] leading-[1.04] font-bold tracking-tight text-[var(--hm-ink)]"
                                style={{ overflowWrap: 'break-word' }}
                            >
                                Home help at your door in 10 to 15 minutes.
                            </h1>
                            <p className="max-w-[50ch] text-base leading-relaxed text-[var(--hm-muted)] sm:text-lg">
                                Book a background-checked helper by the hour for
                                cleaning, dishwashing, laundry, and kitchen
                                prep. No phone calls, no negotiation.
                            </p>
                        </div>

                        <div className="space-y-4 border-t border-[var(--hm-line)] pt-6">
                            <div className="flex flex-wrap gap-2">
                                {durationOptions.map((tier) => {
                                    const active =
                                        tier.minutes === selectedMinutes;
                                    return (
                                        <button
                                            key={tier.minutes}
                                            type="button"
                                            onClick={() =>
                                                setSelectedMinutes(tier.minutes)
                                            }
                                            className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hm-accent)] ${
                                                active
                                                    ? 'bg-[var(--hm-ink)] text-[var(--hm-bg)]'
                                                    : 'bg-[var(--hm-surface)] text-[var(--hm-ink)] hover:bg-[var(--hm-line)]'
                                            }`}
                                        >
                                            {tier.label}
                                        </button>
                                    );
                                })}
                            </div>

                            <div className="flex flex-wrap items-baseline justify-between gap-4">
                                <div>
                                    <span className="text-3xl font-bold text-[var(--hm-ink)] tabular-nums">
                                        {activeTier.price}
                                    </span>
                                    <p className="mt-1 text-sm text-[var(--hm-muted)]">
                                        {activeTier.note}
                                    </p>
                                </div>

                                <div className="flex flex-wrap items-center gap-3">
                                    <Link
                                        href={pricingRoute().url}
                                        className="inline-flex items-center justify-center rounded-full bg-[var(--hm-accent)] px-6 py-3 text-sm font-semibold text-[var(--hm-accent-ink)] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hm-accent)]"
                                    >
                                        Book an hour
                                    </Link>
                                </div>
                            </div>

                            <div className="pt-2">
                                <AppStoreButtons />
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-5">
                        <div className="rounded-2xl bg-[var(--hm-surface)] p-6 sm:p-8">
                            <div className="mb-6 flex items-baseline justify-between border-b border-[var(--hm-line)] pb-4">
                                <h2 className="text-base font-semibold text-[var(--hm-ink)]">
                                    Request to doorbell
                                </h2>
                                <span className="text-sm font-semibold text-[var(--hm-accent)]">
                                    10–15 min
                                </span>
                            </div>

                            <ol className="relative space-y-6 border-l-2 border-[var(--hm-accent)] pl-6">
                                {timeline.map((item) => (
                                    <li key={item.stage} className="space-y-1">
                                        <div className="flex items-baseline justify-between gap-4">
                                            <span className="text-sm font-semibold text-[var(--hm-ink)]">
                                                {item.stage}
                                            </span>
                                            <span className="text-xs font-semibold text-[var(--hm-muted)] tabular-nums">
                                                {item.time}
                                            </span>
                                        </div>
                                        <p className="text-sm leading-relaxed text-[var(--hm-muted)]">
                                            {item.detail}
                                        </p>
                                    </li>
                                ))}
                            </ol>
                        </div>
                    </div>
                </div>
            </section>

            {/* 2. How it works (3 steps) */}
            <section
                id="how-it-works"
                className="border-b border-[var(--hm-line)]"
            >
                <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-12 lg:py-20">
                    <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
                        <h2 className="text-2xl font-bold text-[var(--hm-ink)] sm:text-3xl">
                            How it works
                        </h2>
                    </div>

                    <div className="grid gap-8 md:grid-cols-3">
                        {howItWorksSteps.map((step) => (
                            <div
                                key={step.number}
                                className="space-y-2 border-t border-[var(--hm-line)] pt-5"
                            >
                                <span className="text-xs font-semibold text-[var(--hm-accent)] tabular-nums">
                                    {step.number}
                                </span>
                                <h3 className="text-lg font-bold text-[var(--hm-ink)]">
                                    {step.title}
                                </h3>
                                <p className="text-sm leading-relaxed text-[var(--hm-muted)]">
                                    {step.detail}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 3. Services and flat hourly price */}
            <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-12 lg:py-20">
                <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
                    <div className="max-w-xl space-y-2">
                        <h2 className="text-2xl font-bold text-[var(--hm-ink)] sm:text-3xl">
                            Four chores, one hourly rate
                        </h2>
                        <p className="text-base text-[var(--hm-muted)]">
                            Tell your helper what to prioritize when they
                            arrive. Mix and match within your booked hour.
                        </p>
                    </div>
                    <Link
                        href={pricingRoute().url}
                        className="text-sm font-semibold text-[var(--hm-ink)] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hm-accent)]"
                    >
                        View hourly pricing
                    </Link>
                </div>

                <div className="divide-y divide-[var(--hm-line)] border-y border-[var(--hm-line)]">
                    {chores.map((chore) => (
                        <div
                            key={chore.name}
                            className="grid items-baseline gap-2 py-5 sm:grid-cols-12 sm:gap-6"
                        >
                            <div className="text-lg font-semibold text-[var(--hm-ink)] sm:col-span-3">
                                {chore.name}
                            </div>
                            <p className="text-sm leading-relaxed text-[var(--hm-muted)] sm:col-span-7">
                                {chore.detail}
                            </p>
                            <div className="text-sm font-semibold text-[var(--hm-ink)] tabular-nums sm:col-span-2 sm:text-right">
                                {currencySymbol}
                                {hourlyRate} / hr
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* 4. Trust: verified helpers, auto-reassign */}
            <section className="border-y border-[var(--hm-line)] bg-[var(--hm-surface)]">
                <div className="mx-auto grid max-w-[1440px] gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-12 lg:py-20">
                    <div className="space-y-3 lg:col-span-5">
                        <h2 className="text-2xl font-bold text-[var(--hm-ink)] sm:text-3xl">
                            Built for reliability at your doorstep
                        </h2>
                        <p className="max-w-[42ch] text-sm leading-relaxed text-[var(--hm-muted)] sm:text-base">
                            Every booking is backed by verified helpers and
                            automatic backup dispatch.
                        </p>
                        <div className="flex flex-wrap gap-4 pt-2 text-sm">
                            <Link
                                href={areasRoute().url}
                                className="font-semibold text-[var(--hm-ink)] underline underline-offset-4"
                            >
                                Service areas
                            </Link>
                            <Link
                                href={contactRoute().url}
                                className="font-semibold text-[var(--hm-muted)] underline underline-offset-4 hover:text-[var(--hm-ink)]"
                            >
                                Contact support
                            </Link>
                        </div>
                    </div>

                    <div className="divide-y divide-[var(--hm-line)] border-y border-[var(--hm-line)] lg:col-span-7">
                        <div className="space-y-1.5 py-5">
                            <h3 className="text-base font-semibold text-[var(--hm-ink)]">
                                Background &amp; ID verified
                            </h3>
                            <p className="text-sm leading-relaxed text-[var(--hm-muted)]">
                                Every helper completes identity checks and
                                in-person onboarding before their first booking.
                            </p>
                        </div>
                        <div className="space-y-1.5 py-5">
                            <h3 className="text-base font-semibold text-[var(--hm-ink)]">
                                Auto-reassign if delayed
                            </h3>
                            <p className="text-sm leading-relaxed text-[var(--hm-muted)]">
                                If your assigned helper cannot make it, Maidora
                                automatically dispatches the next nearest
                                helper.
                            </p>
                        </div>
                        <div className="space-y-1.5 py-5">
                            <h3 className="text-base font-semibold text-[var(--hm-ink)]">
                                4-digit start OTP
                            </h3>
                            <p className="text-sm leading-relaxed text-[var(--hm-muted)]">
                                Your session timer only starts when you share
                                your start OTP at the door.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 5. FAQ */}
            {faqs.length > 0 && (
                <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-12 lg:py-20">
                    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                        <h2 className="text-2xl font-bold text-[var(--hm-ink)] sm:text-3xl">
                            Common questions
                        </h2>
                        <Link
                            href={faqRoute().url}
                            className="text-sm font-semibold text-[var(--hm-ink)] underline underline-offset-4"
                        >
                            All FAQs
                        </Link>
                    </div>

                    <div className="divide-y divide-[var(--hm-line)] border-y border-[var(--hm-line)]">
                        {faqs.slice(0, 6).map((item) => (
                            <details key={item.id} className="group py-5">
                                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-[var(--hm-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hm-accent)]">
                                    <span>{item.question}</span>
                                    <span className="text-sm font-normal text-[var(--hm-muted)] group-open:hidden">
                                        +
                                    </span>
                                    <span className="hidden text-sm font-normal text-[var(--hm-muted)] group-open:inline">
                                        −
                                    </span>
                                </summary>
                                <p className="mt-3 max-w-[68ch] text-sm leading-relaxed text-[var(--hm-muted)]">
                                    {item.answer}
                                </p>
                            </details>
                        ))}
                    </div>
                </section>
            )}

            {/* 6. Closing CTA: Book an hour */}
            <section className="border-t border-[var(--hm-line)]">
                <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-6 px-4 py-14 sm:px-6 lg:px-12 lg:py-16">
                    <div className="max-w-xl space-y-2">
                        <h2 className="text-2xl font-bold text-[var(--hm-ink)] sm:text-3xl">
                            Need help right now?
                        </h2>
                        <p className="text-sm text-[var(--hm-muted)] sm:text-base">
                            Book an hour in seconds and get a verified helper at
                            your door in 10–15 minutes.
                        </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                        <Link
                            href={pricingRoute().url}
                            className="inline-flex items-center justify-center rounded-full bg-[var(--hm-accent)] px-6 py-3 text-sm font-semibold text-[var(--hm-accent-ink)] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hm-accent)]"
                        >
                            Book an hour
                        </Link>
                        <AppStoreButtons />
                    </div>
                </div>
            </section>
        </>
    );
}
