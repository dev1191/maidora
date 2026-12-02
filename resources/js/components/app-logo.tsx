import { usePage } from '@inertiajs/react';
import AppLogoIcon from '@/components/app-logo-icon';
import { cn } from '@/lib/utils';

type BrandingProps = {
    light_logo?: string | null;
    dark_logo?: string | null;
    favicon?: string | null;
};

type AppLogoProps = {
    tone?: 'auto' | 'dark';
    size?: 'sm' | 'md' | 'lg';
    className?: string;
};

export default function AppLogo({
    tone = 'auto',
    size = 'sm',
    className,
}: AppLogoProps) {
    const { name, branding } = usePage<{
        name: string;
        branding?: BrandingProps;
    }>().props;

    const lightLogo = branding?.light_logo ?? branding?.dark_logo ?? null;
    const darkLogo = branding?.dark_logo ?? branding?.light_logo ?? null;

    const imageSizeClass =
        size === 'md'
            ? 'h-10 max-w-[160px]'
            : size === 'lg'
              ? 'h-9 max-w-[160px]'
              : 'h-8 max-w-[150px]';

    if (tone === 'dark' && darkLogo) {
        return (
            <img
                src={darkLogo}
                alt={name}
                className={cn(
                    'w-auto object-contain',
                    imageSizeClass,
                    className,
                )}
            />
        );
    }

    if (tone === 'auto' && (lightLogo || darkLogo)) {
        return (
            <div className={cn('flex items-center', className)}>
                {lightLogo && (
                    <img
                        src={lightLogo}
                        alt={name}
                        className={cn(
                            'w-auto object-contain dark:hidden',
                            imageSizeClass,
                        )}
                    />
                )}
                {darkLogo && (
                    <img
                        src={darkLogo}
                        alt={name}
                        className={cn(
                            'hidden w-auto object-contain dark:block',
                            imageSizeClass,
                        )}
                    />
                )}
            </div>
        );
    }

    if (size === 'sm') {
        return (
            <>
                <div className="flex aspect-square size-8 items-center justify-center rounded-md bg-sidebar-primary text-sidebar-primary-foreground">
                    <AppLogoIcon className="size-5 fill-current text-white dark:text-black" />
                </div>
                <div className="ml-1 grid flex-1 text-left text-sm">
                    <span className="mb-0.5 truncate leading-tight font-semibold">
                        {name}
                    </span>
                </div>
            </>
        );
    }

    return (
        <>
            <span
                className={cn(
                    'flex shrink-0 items-center justify-center rounded-[10px] bg-primary text-primary-foreground shadow-xs',
                    size === 'md' ? 'size-10' : 'size-9',
                )}
            >
                <AppLogoIcon className="size-5" />
            </span>
            <span
                className={cn(
                    'font-bold tracking-tight',
                    size === 'md' ? 'text-xl' : 'text-2xl',
                )}
            >
                {name}
            </span>
        </>
    );
}
