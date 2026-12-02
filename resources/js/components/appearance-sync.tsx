import { usePage } from '@inertiajs/react';
import { useEffect } from 'react';
import { applyAppearanceTokens, useAppearance } from '@/hooks/use-appearance';

type BrandingProps = {
    light_logo?: string | null;
    dark_logo?: string | null;
    favicon?: string | null;
};

export function AppearanceSync() {
    const { appearance, branding } = usePage<{
        appearance?: {
            primary_color?: string;
            secondary_color?: string;
            radius?: string;
            theme?: 'light' | 'dark' | 'system';
        };
        branding?: BrandingProps;
    }>().props;
    const { updateAppearance } = useAppearance();

    useEffect(() => {
        if (!appearance) {
            return;
        }

        applyAppearanceTokens(appearance);
        if (appearance.theme) {
            updateAppearance(appearance.theme);
        }
    }, [
        appearance?.primary_color,
        appearance?.secondary_color,
        appearance?.radius,
        appearance?.theme,
    ]);

    useEffect(() => {
        if (!branding?.favicon || typeof document === 'undefined') {
            return;
        }

        const iconLink =
            document.querySelector<HTMLLinkElement>('link[rel="icon"]');
        if (iconLink) {
            iconLink.href = branding.favicon;
        }
    }, [branding?.favicon]);

    return null;
}
