import { Link, usePage } from '@inertiajs/react';
import { Palette, ShieldCheck, User } from 'lucide-react';
import type { PropsWithChildren } from 'react';
import { useTranslation } from 'react-i18next';
import { Badge } from '@/components/ui/badge';
import { useCurrentUrl } from '@/hooks/use-current-url';
import { edit as editAppearance } from '@/routes/appearance';
import { edit } from '@/routes/profile';
import { edit as editSecurity } from '@/routes/security';

const sidebarNavItems = [
    {
        key: 'profile',
        href: edit(),
        icon: User,
    },
    {
        key: 'security',
        href: editSecurity(),
        icon: ShieldCheck,
    },
    {
        key: 'appearance',
        href: editAppearance(),
        icon: Palette,
    },
];

export default function SettingsLayout({ children }: PropsWithChildren) {
    const { auth, appearance } = usePage().props;
    const { isCurrentOrParentUrl } = useCurrentUrl();
    const { t } = useTranslation('admin');

    return (
        <div className="max-w-8xl mx-auto flex w-full flex-col gap-6 p-4 md:p-6">
            <div className="flex flex-col gap-4 border-b border-border pb-5 lg:flex-row lg:items-end lg:justify-between">
                <div className="space-y-1">
                    <h1 className="text-2xl font-bold tracking-tight">
                        {t('account.title')}
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        {t('account.subtitle')}
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs">
                    {auth?.user?.email && (
                        <Badge variant="outline">{auth.user.email}</Badge>
                    )}
                    {appearance?.theme && (
                        <Badge variant="secondary" className="capitalize">
                            {t('account.theme_badge', {
                                theme: t(`appearance.${appearance.theme}`, {
                                    defaultValue: appearance.theme,
                                }),
                            })}
                        </Badge>
                    )}
                </div>
            </div>

            <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
                <nav
                    aria-label={t('account.title')}
                    className="flex shrink-0 gap-2 overflow-x-auto pb-1 lg:w-64 lg:flex-col lg:overflow-visible lg:pb-0"
                >
                    {sidebarNavItems.map((item) => {
                        const Icon = item.icon;
                        const active = isCurrentOrParentUrl(item.href);

                        return (
                            <Link
                                key={item.key}
                                href={item.href}
                                aria-current={active ? 'page' : undefined}
                                className={`flex min-w-44 items-start gap-3 rounded-xl border px-3.5 py-3 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-ring active:scale-[0.99] ${
                                    active
                                        ? 'border-primary/40 bg-secondary text-foreground'
                                        : 'border-transparent bg-transparent text-muted-foreground hover:bg-secondary/50 hover:text-foreground'
                                }`}
                            >
                                <Icon
                                    className={`mt-0.5 size-4 shrink-0 ${
                                        active
                                            ? 'text-primary'
                                            : 'text-muted-foreground'
                                    }`}
                                />
                                <span>
                                    <span className="block text-sm font-semibold">
                                        {t(`account.nav.${item.key}`)}
                                    </span>
                                    <span className="mt-0.5 block text-xs text-muted-foreground">
                                        {t(`account.nav.${item.key}_desc`)}
                                    </span>
                                </span>
                            </Link>
                        );
                    })}
                </nav>

                <div className="min-w-0 flex-1 space-y-6">{children}</div>
            </div>
        </div>
    );
}
