import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';

export type AppAvatarProps = {
    src?: string | null;
    name: string;
    size?: 'sm' | 'md' | 'lg' | 'xl';
    className?: string;
    fallbackClassName?: string;
};

const SIZE_CLASSES: Record<NonNullable<AppAvatarProps['size']>, string> = {
    sm: 'size-8 text-xs',
    md: 'size-10 text-sm',
    lg: 'size-12 text-base',
    xl: 'size-14 text-lg',
};

function getInitials(name: string): string {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) {
        return '?';
    }

    return parts
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase() ?? '')
        .join('');
}

export function AppAvatar({
    src,
    name,
    size = 'md',
    className,
    fallbackClassName,
}: AppAvatarProps) {
    return (
        <Avatar className={cn(SIZE_CLASSES[size], className)}>
            {src && (
                <AvatarImage src={src} alt={name} className="object-cover" />
            )}
            <AvatarFallback
                className={cn(
                    'bg-muted font-medium text-foreground',
                    fallbackClassName,
                )}
            >
                {getInitials(name)}
            </AvatarFallback>
        </Avatar>
    );
}
