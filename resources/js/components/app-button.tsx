import { usePage } from '@inertiajs/react';
import type * as React from 'react';

import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { cn } from '@/lib/utils';

export type AppButtonProps = React.ComponentProps<typeof Button> & {
    loading?: boolean;
    loadingText?: React.ReactNode;
    icon?: React.ReactNode;
    iconPosition?: 'left' | 'right';
};

export function AppButton({
    children,
    loading = false,
    loadingText,
    icon,
    iconPosition = 'left',
    disabled,
    asChild = false,
    size,
    className,
    type,
    title,
    ...props
}: AppButtonProps) {
    const page = usePage<{ isDemo?: boolean }>();
    const isDemoBlocked =
        Boolean(page.props?.isDemo) &&
        page.url.startsWith('/admin') &&
        !page.url.startsWith('/admin/login') &&
        type === 'submit';

    if (asChild) {
        return (
            <Button
                asChild
                size={size}
                disabled={disabled || loading || isDemoBlocked}
                aria-busy={loading || undefined}
                className={className}
                title={isDemoBlocked ? 'Disabled in demo mode' : title}
                {...props}
            >
                {children}
            </Button>
        );
    }

    const isIconOnly = size === 'icon';
    const content =
        loading && loadingText !== undefined ? loadingText : children;

    return (
        <Button
            size={size}
            type={type}
            disabled={disabled || loading || isDemoBlocked}
            aria-busy={loading || undefined}
            title={isDemoBlocked ? 'Disabled in demo mode' : title}
            {...props}
            className={cn('h-10', className)}
        >
            {isIconOnly ? (
                loading ? (
                    <Spinner />
                ) : (
                    (icon ?? content)
                )
            ) : (
                <>
                    {iconPosition === 'left' && (loading ? <Spinner /> : icon)}
                    {content}
                    {iconPosition === 'right' && (loading ? <Spinner /> : icon)}
                </>
            )}
        </Button>
    );
}
