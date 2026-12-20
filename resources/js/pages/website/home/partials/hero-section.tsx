import { Link } from '@inertiajs/react';
import { useState } from 'react';
import { pricing as pricingRoute } from '@/routes/website';

export type DurationOption = {
    minutes: number;
    label: string;
    price: string;
    note: string;
};

const timelineMarkers = [
    {
        time: '0 min',
        label: 'Request',
        detail: 'Pick your hours and confirm your address.',
        isLive: false,
    },
    {
        time: '1 min',
        label: 'Matched',
        detail: 'A nearby verified helper accepts your booking.',
        isLive: false,
    },
    {
        time: '5 min',
        label: 'On the way',
        detail: 'Track live arrival in the app with an exact ETA.',
        isLive: true,
    },
    {
        time: '10–15 min',
        label: 'Arrived',
        detail: 'Share your 4-digit start OTP at the door.',
        isLive: false,
    },
];

export function HeroSection({
    durationOptions,
}: {
    durationOptions: DurationOption[];
}) {
    const [selectedMinutes, setSelectedMinutes] = useState<number>(60);
    const activeTier =
        durationOptions.find((t) => t.minutes === selectedMinutes) ??
        durationOptions[0];

    return (
        <section className="border-b border-[var(--hm-line)]">
            <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:px-12 lg:py-16">
                <div className="space-y-6 lg:col-span-5">
                    <div className="space-y-4">
                        <h1
                            className="min-w-0 text-[clamp(2.25rem,4vw,3.75rem)] leading-[1.06] font-bold tracking-tight text-[var(--hm-ink)]"
                            style={{ overflowWrap: 'break-word' }}
                        >
                            Home help at your door in 10 to 15 minutes.
                        </h1>
                        <p className="max-w-[48ch] text-base leading-relaxed text-[var(--hm-muted)]">
                            Book a background-checked helper by the hour for
                            cleaning, dishwashing, laundry, and kitchen prep. No
                            phone calls, no negotiation.
                        </p>
                    </div>

                    <div className="space-y-4 border-t border-[var(--hm-line)] pt-5">
                        <div className="flex flex-wrap gap-2">
                            {durationOptions.map((tier) => {
                                const active = tier.minutes === selectedMinutes;
                                return (
                                    <button
                                        key={tier.minutes}
                                        type="button"
                                        onClick={() =>
                                            setSelectedMinutes(tier.minutes)
                                        }
                                        className={`rounded-full px-4 py-2 text-base font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hm-accent)] ${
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

                        <div className="flex flex-wrap items-center justify-between gap-4">
                            <div>
                                <span className="text-3xl font-bold text-[var(--hm-ink)] tabular-nums">
                                    {activeTier.price}
                                </span>
                                <p className="mt-1 text-base text-[var(--hm-muted)]">
                                    {activeTier.note}
                                </p>
                            </div>
                            <Link
                                href={pricingRoute().url}
                                className="inline-flex items-center justify-center rounded-full bg-[var(--hm-accent)] px-6 py-3 text-base font-semibold text-[var(--hm-accent-ink)] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hm-accent)]"
                            >
                                Book an hour
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Phone beside vertical 0-10 min Request-to-doorbell timeline */}
                <div className="flex flex-col items-center gap-8 md:flex-row md:items-center md:justify-end lg:col-span-7">
                    <div className="flex flex-col items-center">
                        <img
                            src="/images/screen/maidora-C-21-live-tracking.png"
                            alt="Maidora live tracking screen showing helper on the way"
                            width={320}
                            height={640}
                            className="h-auto w-[300px] object-contain sm:w-[320px]"
                        />
                        <span className="mt-2 text-xs text-[var(--hm-muted)]">
                            Sample screen
                        </span>
                    </div>

                    <div className="w-full max-w-[340px] rounded-2xl border border-[var(--hm-line)] bg-[var(--hm-surface)] p-7">
                        <div className="mb-6 flex items-baseline justify-between border-b border-[var(--hm-ink)]/20 pb-3">
                            <h2 className="text-lg font-bold text-[var(--hm-ink)]">
                                Request to doorbell
                            </h2>
                            <span className="text-sm font-semibold text-[var(--hm-ink)] tabular-nums">
                                0–10 min
                            </span>
                        </div>

                        <ol className="relative space-y-6 border-l-2 border-[var(--hm-ink)]/35 pl-6">
                            {timelineMarkers.map((item) => (
                                <li
                                    key={item.label}
                                    className="relative space-y-1"
                                >
                                    <span
                                        aria-hidden="true"
                                        className={`absolute top-1.5 -left-[31px] h-3.5 w-3.5 rounded-full border-2 ${
                                            item.isLive
                                                ? 'border-[var(--hm-accent)] bg-[var(--hm-accent)]'
                                                : 'border-[var(--hm-ink)] bg-[var(--hm-bg)]'
                                        }`}
                                    />
                                    <div className="flex items-baseline justify-between gap-2">
                                        <span
                                            className={`text-base font-semibold ${
                                                item.isLive
                                                    ? 'text-[var(--hm-accent)]'
                                                    : 'text-[var(--hm-ink)]'
                                            }`}
                                        >
                                            {item.label}
                                        </span>
                                        <span className="text-sm font-semibold text-[var(--hm-muted)] tabular-nums">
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
    );
}
