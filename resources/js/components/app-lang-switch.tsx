import { router } from '@inertiajs/react';
import { Check, Languages } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { AVAILABLE_LOCALES } from '@/i18n';

export type AppLangSwitchProps = {
    variant?: 'icon' | 'button';
    align?: 'start' | 'center' | 'end';
};

export function AppLangSwitch({
    variant = 'icon',
    align = 'end',
}: AppLangSwitchProps) {
    const { t, i18n } = useTranslation('common');
    const [switching, setSwitching] = useState(false);

    const locale = i18n.language || 'en';
    const active = AVAILABLE_LOCALES.find((item) => item.code === locale);

    async function handleSwitch(nextLocale: string) {
        if (nextLocale === locale || switching) {
            return;
        }

        setSwitching(true);
        await i18n.changeLanguage(nextLocale);

        if (typeof window !== 'undefined') {
            window.localStorage.setItem('maidora_locale', nextLocale);
        }

        router.post(
            '/locale',
            { locale: nextLocale },
            {
                preserveScroll: true,
                onFinish: () => setSwitching(false),
            },
        );
    }

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button
                    type="button"
                    variant="ghost"
                    size={variant === 'icon' ? 'icon' : 'sm'}
                    disabled={switching}
                    aria-label={t('language')}
                    className={
                        variant === 'icon' ? 'size-9' : 'h-9 gap-1.5 px-2.5'
                    }
                >
                    <Languages className="size-4" />
                    {variant === 'button' && (
                        <span className="text-xs font-medium">
                            {active?.nativeLabel ?? locale.toUpperCase()}
                        </span>
                    )}
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align={align} className="w-40">
                {AVAILABLE_LOCALES.map((item) => (
                    <DropdownMenuItem
                        key={item.code}
                        onSelect={() => void handleSwitch(item.code)}
                        className="flex items-center justify-between"
                    >
                        <span>
                            {item.nativeLabel}
                            <span className="ml-1.5 text-xs text-muted-foreground">
                                ({item.code.toUpperCase()})
                            </span>
                        </span>
                        {item.code === locale && (
                            <Check className="size-3.5 text-primary" />
                        )}
                    </DropdownMenuItem>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
