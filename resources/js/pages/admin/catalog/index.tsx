import { Head, usePage } from '@inertiajs/react';
import { FolderTree, Sparkles } from 'lucide-react';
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
    const permissions = new Set(auth.permissions ?? []);
    const isSuperAdmin = (auth.roles ?? []).includes('super_admin');
    const canManage = isSuperAdmin || permissions.has('catalog.manage');

    const activeServices = services.filter((s) => s.active).length;
    const activeCategories = categories.filter((c) => c.active).length;

    const summary = [
        { label: 'Total services', value: String(services.length) },
        { label: 'Active services', value: String(activeServices) },
        { label: 'Total categories', value: String(categories.length) },
        { label: 'Active categories', value: String(activeCategories) },
    ];

    return (
        <>
            <Head title="Services & Categories" />

            <div className="max-w-8xl mx-auto flex w-full flex-1 flex-col gap-8 p-4 md:p-6">
                <header className="space-y-2 border-b border-border pb-6">
                    <h1 className="min-w-0 text-3xl font-semibold tracking-tight text-foreground">
                        Services &amp; Categories
                    </h1>
                    <p className="max-w-2xl text-sm text-muted-foreground">
                        Create and edit the services and categories that make up
                        the service catalog.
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

                <Tabs defaultValue="services" className="w-full space-y-6">
                    <TabsList className="inline-flex h-auto items-center gap-1 rounded-xl border border-border bg-muted/50 p-1">
                        <TabsTrigger
                            value="services"
                            className="gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium text-muted-foreground data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm"
                        >
                            <Sparkles className="size-4" />
                            Services
                            <Badge
                                variant="secondary"
                                className="px-1.5 py-0 text-[11px] tabular-nums"
                            >
                                {services.length}
                            </Badge>
                        </TabsTrigger>
                        <TabsTrigger
                            value="categories"
                            className="gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium text-muted-foreground data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm"
                        >
                            <FolderTree className="size-4" />
                            Categories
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
