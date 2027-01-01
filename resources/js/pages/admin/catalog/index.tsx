import { Head, usePage } from '@inertiajs/react';
import { FolderTree, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { dashboard } from '@/routes/admin';
import { index } from '@/routes/admin/catalog';
import { type CategoryItem, CategoryPartial } from './partials/category';
import { type ServiceItem, ServicePartial } from './partials/service';

type Props = {
    categories: CategoryItem[];
    services: ServiceItem[];
};

export default function AdminCatalogIndex({ categories, services }: Props) {
    const { auth } = usePage().props;
    const { t } = useTranslation('admin');
    const permissions = new Set(auth.permissions ?? []);
    const isSuperAdmin = (auth.roles ?? []).includes('super_admin');
    const canManage = isSuperAdmin || permissions.has('catalog.manage');

    const activeServices = services.filter((s) => s.active).length;
    const activeCategories = categories.filter((c) => c.active).length;

    const summary = [
        { label: t('catalog.total_services'), value: String(services.length) },
        { label: t('catalog.active_services'), value: String(activeServices) },
        {
            label: t('catalog.total_categories'),
            value: String(categories.length),
        },
        {
            label: t('catalog.active_categories'),
            value: String(activeCategories),
        },
    ];

    return (
        <>
            <Head title={t('catalog.title')} />

            <div className="max-w-8xl mx-auto flex w-full flex-1 flex-col gap-8 p-4 md:p-6">
                <header className="space-y-2 border-b border-border pb-6">
                    <h1 className="min-w-0 text-3xl font-semibold tracking-tight text-foreground">
                        {t('catalog.title')}
                    </h1>
                    <p className="max-w-2xl text-sm text-muted-foreground">
                        {t('catalog.subtitle')}
                    </p>
                </header>

                <dl className="grid grid-cols-2 divide-y divide-border border-b border-border sm:grid-cols-4 sm:divide-x sm:divide-y-0">
                    {summary.map((item) => (
                        <div
                            key={item.label}
                            className="flex flex-col gap-1 py-4 sm:px-5 sm:first:pl-0 sm:last:pr-0"
                        >
                            <dt className="text-xs text-muted-foreground">
                                {item.label}
                            </dt>
                            <dd className="text-2xl font-semibold tracking-tight text-foreground tabular-nums">
                                {item.value}
                            </dd>
                        </div>
                    ))}
                </dl>

                <Tabs defaultValue="services" className="w-full space-y-4">
                    <TabsList>
                        <TabsTrigger value="services">
                            <Sparkles className="size-4" />
                            {t('catalog.services')}
                            <Badge
                                variant="secondary"
                                className="px-1.5 py-0 text-[11px] tabular-nums"
                            >
                                {services.length}
                            </Badge>
                        </TabsTrigger>
                        <TabsTrigger value="categories">
                            <FolderTree className="size-4" />
                            {t('catalog.categories')}
                            <Badge
                                variant="secondary"
                                className="px-1.5 py-0 text-[11px] tabular-nums"
                            >
                                {categories.length}
                            </Badge>
                        </TabsTrigger>
                    </TabsList>

                    <TabsContent value="services">
                        <ServicePartial
                            categories={categories}
                            services={services}
                            canManage={canManage}
                        />
                    </TabsContent>

                    <TabsContent value="categories">
                        <CategoryPartial
                            categories={categories}
                            canManage={canManage}
                        />
                    </TabsContent>
                </Tabs>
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
