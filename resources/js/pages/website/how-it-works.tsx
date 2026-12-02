import { Head, Link } from '@inertiajs/react';
import type { CSSProperties } from 'react';
import { Button } from '@/components/ui/button';
import { contact, services } from '@/routes/website';

const steps = [
    {
        step: '01',
        title: 'Choose Service & Address',
        description:
            'Verify phone via OTP in the mobile app, pick a service package and any add-ons, and check address zone coverage.',
    },
    {
        step: '02',
        title: 'Review Upfront Quote',
        description:
            'Inspect total duration, price breakdown, and cancellation policy before confirming instant or scheduled booking.',
    },
    {
        step: '03',
        title: 'Smart Dispatch & Arrival',
        description:
            'Nearby eligible, verified professionals receive the offer. Once assigned, track arrival status and confirm start.',
    },
    {
        step: '04',
        title: 'Completion & Support',
        description:
            'Checklist-backed service execution, transparent payment and wallet refunds when needed, and rating/support in one tap.',
    },
];

export default function HowItWorks() {
    return (
        <>
            <Head title="How It Works" />

            <div className="mx-auto max-w-[1440px] space-y-14 px-4 py-14 sm:px-6 lg:px-12 lg:py-20">
                <div className="max-w-2xl space-y-4">
                    <h1
                        className="hm-enter text-[clamp(2.25rem,3.6vw,3.5rem)] font-bold text-foreground"
                        style={{ '--i': 0 } as CSSProperties}
                    >
                        How Maidora works
                    </h1>
                    <p
                        className="hm-enter max-w-[54ch] text-base leading-relaxed text-muted-foreground sm:text-lg"
                        style={{ '--i': 1 } as CSSProperties}
                    >
                        Built for quick booking, dependable dispatch, and clear
                        accountability from arrival to completion.
                    </p>
                </div>

                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {steps.map((item, index) => (
                        <div
                            key={item.step}
                            data-reveal=""
                            style={{ '--i': index } as CSSProperties}
                            className="space-y-3 border-t border-foreground pt-6"
                        >
                            <span className="num block text-3xl font-bold text-primary">
                                {item.step}
                            </span>
                            <h2 className="text-lg font-bold text-foreground">
                                {item.title}
                            </h2>
                            <p className="text-sm leading-relaxed text-muted-foreground">
                                {item.description}
                            </p>
                        </div>
                    ))}
                </div>

                <div className="flex flex-wrap items-center gap-3 border-t border-border pt-10">
                    <Button
                        asChild
                        className="h-11 rounded-[10px] px-6 text-sm font-semibold"
                    >
                        <Link href={services()}>Browse Services</Link>
                    </Button>
                    <Button
                        asChild
                        variant="outline"
                        className="h-11 rounded-[10px] px-6 text-sm font-semibold"
                    >
                        <Link href={contact()}>Contact Support</Link>
                    </Button>
                </div>
            </div>
        </>
    );
}
