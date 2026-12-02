import { Head } from '@inertiajs/react';
import type { CSSProperties } from 'react';

type FaqItem = {
    id: number;
    category: string | null;
    question: string;
    answer: string;
};

export default function Faq({ faqs }: { faqs: FaqItem[] }) {
    return (
        <>
            <Head title="Frequently Asked Questions" />

            <div className="mx-auto max-w-[1440px] space-y-12 px-4 py-14 sm:px-6 lg:px-12 lg:py-20">
                <div className="max-w-2xl space-y-4">
                    <h1
                        className="hm-enter text-[clamp(2.25rem,3.6vw,3.5rem)] font-bold text-foreground"
                        style={{ '--i': 0 } as CSSProperties}
                    >
                        Frequently Asked Questions
                    </h1>
                    <p
                        className="hm-enter max-w-[54ch] text-base leading-relaxed text-muted-foreground sm:text-lg"
                        style={{ '--i': 1 } as CSSProperties}
                    >
                        Answers about booking, arrival windows, pricing, and
                        support.
                    </p>
                </div>

                {faqs.length === 0 ? (
                    <div className="rounded-[12px] border border-border bg-secondary/40 p-10 text-center text-sm text-muted-foreground">
                        FAQs will be published shortly.
                    </div>
                ) : (
                    <div className="ruled">
                        {faqs.map((item, index) => (
                            <div
                                key={item.id}
                                data-reveal=""
                                style={{ '--i': index } as CSSProperties}
                                className="grid gap-4 py-6 md:grid-cols-12"
                            >
                                <div className="space-y-2 md:col-span-5">
                                    {item.category && (
                                        <span className="inline-flex rounded-full bg-primary/10 px-3 py-0.5 text-xs font-semibold text-primary">
                                            {item.category}
                                        </span>
                                    )}
                                    <h2 className="text-lg font-bold text-foreground">
                                        {item.question}
                                    </h2>
                                </div>
                                <p className="max-w-[60ch] text-sm leading-relaxed text-muted-foreground sm:text-base md:col-span-7">
                                    {item.answer}
                                </p>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </>
    );
}
