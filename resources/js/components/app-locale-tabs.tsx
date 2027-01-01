import { Languages } from 'lucide-react';
import { AVAILABLE_LOCALES, type SupportedLocale } from '@/i18n';
import { cn } from '@/lib/utils';

export type TranslatableValue = {
    en: string;
    hi?: string;
    [key: string]: string | undefined;
};

export function AppLocaleTabs({
    value,
    onChange,
    className,
}: {
    value: SupportedLocale;
    onChange: (locale: SupportedLocale) => void;
    className?: string;
}) {
    return (
        <div
            className={cn(
                'inline-flex items-center gap-1 rounded-lg border border-border bg-muted/40 p-1',
                className,
            )}
            role="tablist"
            aria-label="Content language"
        >
            <Languages className="mx-1.5 size-3.5 text-muted-foreground" />
            {AVAILABLE_LOCALES.map((locale) => {
                const active = value === locale.code;
                return (
                    <button
                        key={locale.code}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => onChange(locale.code)}
                        className={cn(
                            'rounded-md px-2.5 py-1 text-xs font-medium transition-colors',
                            active
                                ? 'bg-background text-foreground shadow-xs'
                                : 'text-muted-foreground hover:text-foreground',
                        )}
                    >
                        {locale.nativeLabel}{' '}
                        <span className="text-[10px] opacity-70">
                            ({locale.code.toUpperCase()})
                        </span>
                    </button>
                );
            })}
        </div>
    );
}
