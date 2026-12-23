import { Link } from '@inertiajs/react';
import { useCurrencyFormat } from '@/lib/currency';
import { pricing as pricingRoute } from '@/routes/website';
import type { DurationOption } from './hero-section';

const chores = [
    {
        name: 'Cleaning',
        detail: 'Sweeping, mopping, dusting, and surface wipe-downs.',
    },
    {
        name: 'Dishwashing',
        detail: 'Utensils, sink cleanup, and drying rack organization.',
    },
    {
        name: 'Laundry',
        detail: 'Sorting, folding, and putting away everyday clothes.',
    },
    {
        name: 'Kitchen prep',
        detail: 'Vegetable chopping, counter prep, and post-cook tidy-up.',
    },
];

export function PricingSection({
    hourlyRate,
    durationOptions,
}: {
    hourlyRate: number;
    durationOptions: DurationOption[];
}) {
    const formatCurrency = useCurrencyFormat();

    return (
        <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-12 lg:py-20">
            <div className="grid items-center gap-10 lg:grid-cols-12">
                <div className="flex flex-col items-center justify-center lg:col-span-4">
                    <img
                        src="/images/screen/maidora-N-07-book-later.png"
                        alt="Maidora app screen for scheduling a booking later"
                        width={320}
                        height={640}
                        loading="lazy"
                        className="h-auto w-[300px] object-contain sm:w-[320px]"
                    />
                    <span className="mt-2 text-xs text-[var(--hm-muted)]">
                        Sample screen
                    </span>
                </div>

                <div className="space-y-6 lg:col-span-8">
                    <div className="space-y-2">
                        <div className="flex flex-wrap items-end justify-between gap-4">
                            <h2 className="text-2xl font-bold text-[var(--hm-ink)] sm:text-3xl">
                                {formatCurrency(hourlyRate)}/hr — four chores
                                covered
                            </h2>
                            <Link
                                href={pricingRoute().url}
                                className="text-base font-semibold text-[var(--hm-ink)] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hm-accent)]"
                            >
                                View hourly pricing
                            </Link>
                        </div>
                        <p className="max-w-[60ch] text-base leading-relaxed text-[var(--hm-muted)]">
                            Every length covers all four chores, mixed as you
                            like within your booked time.
                        </p>
                    </div>

                    {/* Clear 3-row duration price table */}
                    <table className="w-full border-collapse border-y border-[var(--hm-line)] text-left">
                        <tbody>
                            {durationOptions.map((tier) => (
                                <tr
                                    key={tier.minutes}
                                    className="border-b border-[var(--hm-line)] last:border-b-0"
                                >
                                    <td className="py-3 font-semibold text-[var(--hm-ink)]">
                                        {tier.label}
                                    </td>
                                    <td className="py-3 text-base text-[var(--hm-muted)]">
                                        {tier.note}
                                    </td>
                                    <td className="py-3 text-right font-bold text-[var(--hm-ink)] tabular-nums">
                                        {tier.price}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    <div className="divide-y divide-[var(--hm-line)] border-b border-[var(--hm-line)]">
                        {chores.map((chore) => (
                            <div
                                key={chore.name}
                                className="grid items-baseline gap-2 py-4 sm:grid-cols-12 sm:gap-6"
                            >
                                <div className="text-lg font-semibold text-[var(--hm-ink)] sm:col-span-4">
                                    {chore.name}
                                </div>
                                <p className="text-base leading-relaxed text-[var(--hm-muted)] sm:col-span-8">
                                    {chore.detail}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
