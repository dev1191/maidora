import { Head } from '@inertiajs/react';
import type { CSSProperties } from 'react';

type PageProps = {
    page: {
        slug: string;
        title: string;
        meta_description: string | null;
        content: string;
        updated_at: string | null;
    };
};

export default function LegalShow({ page }: PageProps) {
    const blocks = page.content.split(/\n{2,}/).filter(Boolean);

    return (
        <>
            <Head title={page.title} />

            <article className="mx-auto max-w-3xl space-y-6 px-4 py-14 sm:px-6 lg:py-20">
                <header
                    className="hm-enter space-y-2 border-b border-foreground pb-6"
                    style={{ '--i': 0 } as CSSProperties}
                >
                    <h1 className="text-[clamp(2rem,3vw,2.75rem)] font-bold text-foreground">
                        {page.title}
                    </h1>
                    {page.updated_at && (
                        <p className="num text-xs text-muted-foreground">
                            Last updated: {page.updated_at}
                        </p>
                    )}
                </header>

                <div className="space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {blocks.map((block, index) => {
                        if (block.startsWith('## ')) {
                            return (
                                <h2
                                    key={index}
                                    className="pt-4 text-xl font-bold text-foreground"
                                >
                                    {block.replace(/^##\s+/, '')}
                                </h2>
                            );
                        }

                        return (
                            <p key={index} className="whitespace-pre-line">
                                {block}
                            </p>
                        );
                    })}
                </div>
            </article>
        </>
    );
}
