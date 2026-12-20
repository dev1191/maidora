import { Head, usePage } from '@inertiajs/react';
import { FolderTree, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { AppButton } from '@/components/app-button';
import { Badge } from '@/components/ui/badge';
import { dashboard } from '@/routes/admin';
import { index } from '@/routes/admin/catalog';
import { type CategoryItem, CategoryPartial } from './partials/category';
import { type ServiceItem, ServicePartial } from './partials/service';

type CatalogTab = 'services' | 'categories';

type Props = {
    categories: CategoryItem[];
    services: ServiceItem[];
};

export default function AdminCatalogIndex({ categories, services }: Props) {
    const { auth } = usePage().props;
    const permissions = new Set(auth.permissions ?? []);
    const isSuperAdmin = (auth.roles ?? []).includes('super_admin');
    const canManage = isSuperAdmin || permissions.has('catalog.manage');

    const [tab, setTab] = useState<CatalogTab>('services');

    const tabs: Array<{
        key: CatalogTab;
        label: string;
        count: number;
        icon: React.ReactNode;
    }> = [
        {
            key: 'services',
            label: 'Services',
            count: services.length,
            icon: <Sparkles className="size-4" />,
        },
        {
            key: 'categories',
            label: 'Categories',
            count: categories.length,
            icon: <FolderTree className="size-4" />,
        },
    ];

    return (
        <>
            <Head title="Services & Categories" />

            <div className="max-w-8xl mx-auto flex w-full flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-col justify-between gap-4 border-b border-border pb-5 sm:flex-row sm:items-end">
                    <div className="space-y-1">
                        <h1 className="text-2xl font-semibold tracking-tight">
                            Services &amp; Categories
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Create and edit the services and categories that
                            make up the service catalog.
                        </p>
                    </div>

                    <div
                        role="tablist"
                        aria-label="Catalog sections"
                        className="flex flex-wrap gap-2"
                    >
                        {tabs.map((item) => (
                            <AppButton
                                key={item.key}
                                type="button"
                                role="tab"
                                aria-selected={tab === item.key}
                                size="sm"
                                variant={
                                    tab === item.key ? 'default' : 'outline'
                                }
                                onClick={() => setTab(item.key)}
                                className="h-9 gap-1.5 tabular-nums"
                            >
                                {item.icon}
                                <span>{item.label}</span>
                                <Badge
                                    variant="secondary"
                                    className={
                                        tab === item.key
                                            ? 'bg-primary-foreground/20 px-1.5 py-0 text-[11px] text-primary-foreground'
                                            : 'px-1.5 py-0 text-[11px]'
                                    }
                                >
                                    {item.count}
                                </Badge>
                            </AppButton>
                        ))}
                    </div>
                </div>

                {tab === 'services' && (
                    <ServicePartial
                        categories={categories}
                        services={services}
                        canManage={canManage}
                    />
                )}

                {tab === 'categories' && (
                    <CategoryPartial
                        categories={categories}
                        canManage={canManage}
                    />
                )}
            </div>
        </>
    );
}

AdminCatalogIndex.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
        {
            title: 'Services & Categories',
            href: index(),
        },
    ],
};
