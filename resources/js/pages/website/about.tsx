import { Head, usePage } from '@inertiajs/react';
import type { CSSProperties } from 'react';

export default function About() {
    const { name, tagline } = usePage().props;

    return (
        <>
            <Head title="About Us" />

            <div className="mx-auto max-w-[1440px] space-y-14 px-4 py-14 sm:px-6 lg:px-12 lg:py-20">
                <div className="max-w-3xl space-y-4">
                    <h1
                        className="hm-enter text-[clamp(2.25rem,3.6vw,3.5rem)] font-bold text-foreground"
                        style={{ '--i': 0 } as CSSProperties}
                    >
                        {tagline}
                    </h1>
                    <p
                        className="hm-enter max-w-[58ch] text-base leading-relaxed text-muted-foreground sm:text-lg"
                        style={{ '--i': 1 } as CSSProperties}
                    >
                        {name} is an on-demand instant home-help platform
                        built for dependable quality, safety, and transparent
                        hourly pricing. Rather than leaving households to phone
                        around or negotiate in an unstructured marketplace, we
                        manage helper verification, 10–15 minute dispatch, and
                        support end to end.
                    </p>
                </div>

                <div className="grid gap-8 border-t border-foreground pt-10 md:grid-cols-2">
                    <div
                        data-reveal=""
                        style={{ '--i': 0 } as CSSProperties}
                        className="space-y-2"
                    >
                        <h2 className="text-xl font-bold text-foreground">
                            For Households
                        </h2>
                        <p className="max-w-[52ch] text-sm leading-relaxed text-muted-foreground sm:text-base">
                            Book fixed-duration cleaning packages and clear
                            add-ons with confidence. No surprise quotes,
                            reliable arrival windows, and dedicated issue
                            resolution.
                        </p>
                    </div>
                    <div
                        data-reveal=""
                        style={{ '--i': 1 } as CSSProperties}
                        className="space-y-2"
                    >
                        <h2 className="text-xl font-bold text-foreground">
                            For Cleaning Professionals
                        </h2>
                        <p className="max-w-[52ch] text-sm leading-relaxed text-muted-foreground sm:text-base">
                            Structured onboarding, predictable schedules, clear
                            daily earnings visibility, and respectful
                            operational support every step of the way.
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}
