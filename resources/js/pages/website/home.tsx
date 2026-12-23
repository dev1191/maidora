import { Head } from '@inertiajs/react';
import { ClosingCtaSection } from './home/partials/closing-cta-section';
import { FaqSection } from './home/partials/faq-section';
import { type DurationOption, HeroSection } from './home/partials/hero-section';
import { HowItWorksSection } from './home/partials/how-it-works-section';
import { PricingSection } from './home/partials/pricing-section';
import { TrustSection } from './home/partials/trust-section';

export default function Home({
    hourlyRate,
    durationOptions = [],
}: {
    hourlyRate: number;
    durationOptions?: DurationOption[];
}) {
    return (
        <>
            <Head title="Instant Home-Help in 10–15 Minutes" />
            <HeroSection durationOptions={durationOptions} />
            <HowItWorksSection />
            <PricingSection
                hourlyRate={hourlyRate}
                durationOptions={durationOptions}
            />
            <TrustSection />
            <FaqSection />
            <ClosingCtaSection />
        </>
    );
}
