import { Head } from '@inertiajs/react';
import { ClosingCtaSection } from './home/partials/closing-cta-section';
import { FaqSection } from './home/partials/faq-section';
import { HeroSection } from './home/partials/hero-section';
import { HowItWorksSection } from './home/partials/how-it-works-section';
import { PricingSection } from './home/partials/pricing-section';
import { TrustSection } from './home/partials/trust-section';

const defaultDurationOptions = [
    {
        minutes: 60,
        label: '60 min',
        multiplier: 1,
        note: '1 hour',
    },
    {
        minutes: 90,
        label: '90 min',
        multiplier: 1.45,
        note: '1 hour 30 minutes',
    },
    {
        minutes: 120,
        label: '120 min',
        multiplier: 1.9,
        note: '2 hours',
    },
];

export default function Home({
    hourlyRate = 99,
    currencySymbol = '₹',
}: {
    hourlyRate?: number;
    currencySymbol?: string;
}) {
    const durationOptions = defaultDurationOptions.map((tier) => ({
        minutes: tier.minutes,
        label: tier.label,
        price: `${currencySymbol}${Math.round(hourlyRate * tier.multiplier)}`,
        note: tier.note,
    }));

    return (
        <>
            <Head title="Instant Home-Help in 10–15 Minutes" />
            <HeroSection durationOptions={durationOptions} />
            <HowItWorksSection />
            <PricingSection
                hourlyRate={hourlyRate}
                currencySymbol={currencySymbol}
                durationOptions={durationOptions}
            />
            <TrustSection />
            <FaqSection />
            <ClosingCtaSection />
        </>
    );
}
