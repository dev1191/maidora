import { Link } from '@inertiajs/react';
import { pricing as pricingRoute } from '@/routes/website';

export function ClosingCtaSection() {
    return (
        <section className="border-t border-[var(--hm-line)]">
            <div className="mx-auto grid max-w-[1440px] items-center gap-8 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-12 lg:py-16">
                <div className="space-y-4 lg:col-span-7">
                    <h2 className="text-2xl font-bold text-[var(--hm-ink)] sm:text-3xl">
                        Need help right now?
                    </h2>
                    <p className="max-w-xl text-base text-[var(--hm-muted)]">
                        Book an hour in seconds and get a verified helper at
                        your door in 10–15 minutes.
                    </p>
                    <div>
                        <Link
                            href={pricingRoute().url}
                            className="inline-flex items-center justify-center rounded-full bg-[var(--hm-accent)] px-6 py-3 text-base font-semibold text-[var(--hm-accent-ink)] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hm-accent)]"
                        >
                            Book an hour
                        </Link>
                    </div>
                </div>
                <div className="flex flex-col items-center justify-center lg:col-span-5">
                    <img
                        src="/images/screen/maidora-C-18-booked.png"
                        alt="Maidora booking confirmed screen"
                        width={300}
                        height={600}
                        loading="lazy"
                        className="h-auto w-[300px] object-contain"
                    />
                    <span className="mt-2 text-xs text-[var(--hm-muted)]">
                        Sample screen
                    </span>
                </div>
            </div>
        </section>
    );
}
