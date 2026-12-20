import {
    Carousel,
    CarouselContent,
    CarouselItem,
} from '@/components/ui/carousel';

const howItWorksSteps = [
    {
        number: '01',
        title: 'Pick your hours',
        detail: 'Choose 60, 90, or 120 minutes and confirm your address for instant dispatch.',
        screenSrc: '/images/screen/maidora-N-06-help-now.png',
        screenAlt:
            'Maidora app screen showing instant Help Now duration and address selection',
        showSampleScreen: true,
    },
    {
        number: '02',
        title: 'Matched in under a minute',
        detail: 'A nearby background-checked helper accepts. If delayed, Maidora auto-reassigns.',
        screenSrc: '/images/screen/maidora-C-17-finding-a-pro.png',
        screenAlt: 'Maidora app screen showing finding a nearby helper',
        showSampleScreen: false,
    },
    {
        number: '03',
        title: 'Share OTP & start',
        detail: 'Track live arrival, share your 4-digit start OTP at the door, and begin.',
        screenSrc: '/images/screen/maidora-N-09-arrived-start-code.png',
        screenAlt:
            'Maidora app screen showing helper arrived and 4-digit start OTP',
        showSampleScreen: true,
    },
];

export function HowItWorksSection() {
    return (
        <section id="how-it-works" className="border-b border-[var(--hm-line)]">
            <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-12 lg:py-20">
                <h2 className="mb-10 text-2xl font-bold text-[var(--hm-ink)] sm:text-3xl">
                    How it works
                </h2>

                {/* Mobile Carousel */}
                <div className="md:hidden">
                    <Carousel opts={{ align: 'start' }} className="w-full">
                        <CarouselContent>
                            {howItWorksSteps.map((step) => (
                                <CarouselItem
                                    key={step.number}
                                    className="basis-[85%]"
                                >
                                    <div className="flex flex-col items-center space-y-4 text-center">
                                        <div className="flex flex-col items-center">
                                            <img
                                                src={step.screenSrc}
                                                alt={step.screenAlt}
                                                width={300}
                                                height={600}
                                                loading="lazy"
                                                className="h-auto w-[280px] object-contain"
                                            />
                                            {step.showSampleScreen ? (
                                                <span className="mt-2 text-xs text-[var(--hm-muted)]">
                                                    Sample screen
                                                </span>
                                            ) : null}
                                        </div>
                                        <div className="space-y-1">
                                            <span className="text-sm font-semibold text-[var(--hm-muted)] tabular-nums">
                                                {step.number}
                                            </span>
                                            <h3 className="text-lg font-bold text-[var(--hm-ink)]">
                                                {step.title}
                                            </h3>
                                            <p className="text-base leading-relaxed text-[var(--hm-muted)]">
                                                {step.detail}
                                            </p>
                                        </div>
                                    </div>
                                </CarouselItem>
                            ))}
                        </CarouselContent>
                    </Carousel>
                </div>

                {/* Desktop 3-column row */}
                <div className="hidden gap-10 md:grid md:grid-cols-3">
                    {howItWorksSteps.map((step) => (
                        <div
                            key={step.number}
                            className="flex flex-col items-start space-y-5 text-left"
                        >
                            <div className="flex flex-col items-start">
                                <img
                                    src={step.screenSrc}
                                    alt={step.screenAlt}
                                    width={300}
                                    height={600}
                                    loading="lazy"
                                    className="h-auto w-[300px] object-contain"
                                />
                                {step.showSampleScreen ? (
                                    <span className="mt-2 text-xs text-[var(--hm-muted)]">
                                        Sample screen
                                    </span>
                                ) : null}
                            </div>
                            <div className="space-y-1.5">
                                <span className="text-sm font-semibold text-[var(--hm-muted)] tabular-nums">
                                    {step.number}
                                </span>
                                <h3 className="text-lg font-bold text-[var(--hm-ink)]">
                                    {step.title}
                                </h3>
                                <p className="text-base leading-relaxed text-[var(--hm-muted)]">
                                    {step.detail}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
