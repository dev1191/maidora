import { Link, usePage } from '@inertiajs/react';
import { Smartphone } from 'lucide-react';
import { contact } from '@/routes/website';

type Props = {
    variant?: 'light' | 'dark';
    className?: string;
};

export function AppStoreButtons({ variant = 'light', className = '' }: Props) {
    const { appLinks } = usePage().props;
    const androidUrl = appLinks?.android_url;
    const iosUrl = appLinks?.ios_url;

    const baseCard =
        variant === 'dark'
            ? 'border-background/25 bg-background/10 text-background hover:border-background/50 hover:bg-background/15'
            : 'border-border bg-background text-foreground hover:border-primary/50 hover:bg-secondary/60';

    const subText =
        variant === 'dark' ? 'text-background/70' : 'text-muted-foreground';

    const renderStoreButton = (
        label: string,
        store: string,
        href: string | null | undefined,
    ) => {
        const content = (
            <>
                <Smartphone className="size-5 shrink-0 text-primary" />
                <span className="flex flex-col text-left leading-tight">
                    <span className={`text-[11px] font-medium ${subText}`}>
                        {href ? 'Download on' : 'Coming soon to'}
                    </span>
                    <span className="text-sm font-semibold">{store}</span>
                </span>
            </>
        );

        const classes = `inline-flex h-12 items-center gap-3 rounded-[10px] border px-4 transition-colors duration-150 ${baseCard}`;

        if (href) {
            return (
                <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={classes}
                >
                    {content}
                </a>
            );
        }

        return (
            <Link key={label} href={contact()} className={classes}>
                {content}
            </Link>
        );
    };

    return (
        <div className={`flex flex-wrap items-center gap-3 ${className}`}>
            {renderStoreButton('android', 'Google Play', androidUrl)}
            {renderStoreButton('ios', 'App Store', iosUrl)}
        </div>
    );
}
