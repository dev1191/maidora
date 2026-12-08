import { Head, Link } from '@inertiajs/react';
import { AppButton } from '@/components/app-button';

type Props = {
    status: number;
};

const ERROR_COPY: Record<number, { title: string; description: string }> = {
    403: {
        title: 'Access restricted',
        description: 'You do not have permission to view this page.',
    },
    404: {
        title: 'Page not found',
        description:
            'The page you are looking for may have been moved or removed.',
    },
    500: {
        title: 'Something went wrong',
        description:
            'An unexpected server error occurred. Please try again shortly.',
    },
    503: {
        title: 'Service unavailable',
        description:
            'Maidora is undergoing brief maintenance. Please check back soon.',
    },
};

export default function ErrorPage({ status }: Props) {
    const copy = ERROR_COPY[status] ?? {
        title: 'Unexpected error',
        description: 'Please try again or return to the home page.',
    };

    return (
        <>
            <Head title={`${status} — ${copy.title}`} />

            <style>{`
                @keyframes hallmarkRise {
                    from { opacity: 0; transform: translateY(14px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                @keyframes hallmarkFloat {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-6px); }
                }
                .hm-rise-1 { animation: hallmarkRise 420ms cubic-bezier(0.22, 1, 0.36, 1) both; }
                .hm-rise-2 { animation: hallmarkRise 420ms 90ms cubic-bezier(0.22, 1, 0.36, 1) both; }
                .hm-rise-3 { animation: hallmarkRise 420ms 180ms cubic-bezier(0.22, 1, 0.36, 1) both; }
                .hm-float { animation: hallmarkFloat 4.5s ease-in-out infinite; }
                @media (prefers-reduced-motion: reduce) {
                    .hm-rise-1, .hm-rise-2, .hm-rise-3, .hm-float { animation: none; }
                }
            `}</style>

            <main className="flex min-h-screen items-center justify-center bg-background px-6 py-16 text-foreground">
                <div className="w-full max-w-md space-y-6">
                    <div className="hm-rise-1 inline-flex items-center justify-center rounded-2xl border border-border bg-card px-5 py-3 shadow-xs">
                        <p className="hm-float font-mono text-9xl font-semibold tracking-tight text-primary tabular-nums">
                            {status}
                        </p>
                    </div>
                    <div className="hm-rise-2 space-y-2">
                        <h1 className="text-4xl font-semibold tracking-tight">
                            {copy.title}
                        </h1>
                        <p className="text-sm leading-relaxed text-muted-foreground">
                            {copy.description}
                        </p>
                    </div>
                    <div className="hm-rise-3 flex flex-wrap items-center gap-3 pt-2">
                        <AppButton asChild>
                            <Link href="/">Go home</Link>
                        </AppButton>
                        <AppButton
                            type="button"
                            variant="outline"
                            onClick={() => window.history.back()}
                        >
                            Go back
                        </AppButton>
                    </div>
                </div>
            </main>
        </>
    );
}
