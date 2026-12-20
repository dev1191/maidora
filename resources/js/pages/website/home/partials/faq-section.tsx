import { Link } from '@inertiajs/react';
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from '@/components/ui/carousel';
import { faq as faqRoute } from '@/routes/website';

export type FaqItem = {
    id: number;
    category: string | null;
    question: string;
    answer: string;
};

const defaultFaqs: FaqItem[] = [
    {
        id: 1,
        category: 'Booking',
        question: 'How fast can a helper reach me?',
        answer: 'A nearby background-checked helper is dispatched to your door in 10–15 minutes.',
    },
    {
        id: 3,
        category: 'Booking',
        question: "What if my helper can't come?",
        answer: 'If your assigned helper cannot make it, Maidora automatically dispatches the next nearest helper.',
    },
    {
        id: 4,
        category: 'Safety',
        question: 'What happens at the door?',
        answer: 'Share your 4-digit start OTP with your helper at the door. Your session timer starts only when you share it.',
    },
    {
        id: 5,
        category: 'Safety',
        question: 'How are helpers verified?',
        answer: 'Every helper is background-checked and completes identity checks and in-person onboarding before their first booking.',
    },
    {
        id: 6,
        category: 'Pricing',
        question: 'How is the price calculated?',
        answer: 'You pay for the time you book: 60 minutes is ₹199, 90 minutes is ₹289, and 120 minutes is ₹378. Every length covers all four chores — cleaning, dishwashing, laundry, and kitchen prep — mixed as you like within your booked time.',
    },
    {
        id: 7,
        category: 'Booking',
        question: 'Can I cancel my booking?',
        answer: '[to confirm]',
    },
    {
        id: 8,
        category: 'Scope',
        question: 'What will the helper not do?',
        answer: '[to confirm]',
    },
];

export function FaqSection({ faqs = defaultFaqs }: { faqs?: FaqItem[] }) {
    if (faqs.length === 0) {
        return null;
    }

    return (
        <section className="mx-auto max-w-[1440px] space-y-12 px-4 py-14 sm:px-6 lg:px-12 lg:py-20">
            <div className="flex flex-wrap items-end justify-between gap-4">
                <h2 className="text-2xl font-bold text-[var(--hm-ink)] sm:text-3xl">
                    Common questions
                </h2>
                <Link
                    href={faqRoute().url}
                    className="text-base font-semibold text-[var(--hm-ink)] underline underline-offset-4"
                >
                    All FAQs
                </Link>
            </div>

            <div className="divide-y divide-[var(--hm-line)] border-y border-[var(--hm-line)]">
                {faqs.slice(0, 8).map((item, idx) => (
                    <details
                        key={item.id}
                        open={idx < 2}
                        className="group py-5"
                    >
                        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-[var(--hm-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hm-accent)]">
                            <span>{item.question}</span>
                            <span className="text-base font-normal text-[var(--hm-muted)] group-open:hidden">
                                +
                            </span>
                            <span className="hidden text-base font-normal text-[var(--hm-muted)] group-open:inline">
                                −
                            </span>
                        </summary>
                        <p className="mt-3 max-w-[68ch] text-base leading-relaxed text-[var(--hm-muted)]">
                            {item.answer}
                        </p>
                    </details>
                ))}
            </div>

            <Carousel opts={{ align: 'start' }} className="w-full">
                <CarouselContent>
                    <CarouselItem className="basis-[82%] sm:basis-1/2 lg:basis-1/3">
                        <div className="flex flex-col items-center space-y-2">
                            <img
                                src="/images/screen/maidora-N-16-pro-changed.png"
                                alt="Maidora app screen showing automatic helper reassignment"
                                width={300}
                                height={600}
                                loading="lazy"
                                className="h-auto w-[300px] object-contain"
                            />
                            <p className="text-base font-medium text-[var(--hm-ink)]">
                                If your helper can&apos;t come
                            </p>
                            <span className="text-xs text-[var(--hm-muted)]">
                                Sample screen
                            </span>
                        </div>
                    </CarouselItem>
                    <CarouselItem className="basis-[82%] sm:basis-1/2 lg:basis-1/3">
                        <div className="flex flex-col items-center space-y-2">
                            <img
                                src="/images/screen/maidora-N-17-pro-running-late.png"
                                alt="Maidora app screen showing running late notification"
                                width={300}
                                height={600}
                                loading="lazy"
                                className="h-auto w-[300px] object-contain"
                            />
                            <p className="text-base font-medium text-[var(--hm-ink)]">
                                If your helper is late
                            </p>
                            <span className="text-xs text-[var(--hm-muted)]">
                                Sample screen
                            </span>
                        </div>
                    </CarouselItem>
                    <CarouselItem className="basis-[82%] sm:basis-1/2 lg:basis-1/3">
                        <div className="flex flex-col items-center space-y-2">
                            <img
                                src="/images/screen/maidora-N-15-no-pro-available.png"
                                alt="Maidora app screen showing no helper available fallback"
                                width={300}
                                height={600}
                                loading="lazy"
                                className="h-auto w-[300px] object-contain"
                            />
                            <p className="text-base font-medium text-[var(--hm-ink)]">
                                If nobody is free
                            </p>
                            <span className="text-xs text-[var(--hm-muted)]">
                                Sample screen
                            </span>
                        </div>
                    </CarouselItem>
                </CarouselContent>
                <div className="mt-4 flex justify-center gap-2 lg:hidden">
                    <CarouselPrevious className="static translate-y-0" />
                    <CarouselNext className="static translate-y-0" />
                </div>
            </Carousel>
        </section>
    );
}
