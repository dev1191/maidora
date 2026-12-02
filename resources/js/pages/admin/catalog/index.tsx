import { Head } from '@inertiajs/react';
import { FolderTree, Layers, Package, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { dashboard } from '@/routes/admin';
import { index } from '@/routes/admin/catalog';
import { type AddonItem, AddonPartial } from './partials/addon';
import { type CategoryItem, CategoryPartial } from './partials/category';
import { type PackageItem, PackagePartial } from './partials/package';
import { type ServiceItem, ServicePartial } from './partials/service';

type Props = {
    categories: CategoryItem[];
    services: ServiceItem[];
    packages: PackageItem[];
    addons: AddonItem[];
};

type CatalogTab = 'categories' | 'services' | 'packages' | 'addons';

export default function CatalogIndex({
    categories,
    services,
    packages,
    addons,
}: Props) {
    const [tab, setTab] = useState<CatalogTab>('services');

    return (
        <>
            <Head title="Service Catalog" />

            <div className="max-w-8xl mx-auto flex w-full flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
                    <div className="space-y-1">
                        <h1 className="text-2xl font-semibold tracking-tight">
                            Service Catalog
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Manage categories, services, packages, and add-ons.
                        </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                        <Badge variant="secondary">
                            {categories.length} categories
                        </Badge>
                        <Badge variant="secondary">
                            {services.length} services
                        </Badge>
                        <Badge variant="outline">
                            {packages.length} packages
                        </Badge>
                        <Badge variant="outline">{addons.length} add-ons</Badge>
                    </div>
                </div>

                <Tabs
                    value={tab}
                    onValueChange={(value) => setTab(value as CatalogTab)}
                    className="gap-6"
                >
                    <TabsList className="h-auto w-full flex-wrap justify-start gap-1 p-1 sm:w-fit">
                        <TabsTrigger value="categories">
                            <FolderTree className="size-4" />
                            <span>Categories</span>
                            <Badge
                                variant="secondary"
                                className="ml-1 bg-background/80 px-1.5 py-0 text-[11px] text-foreground tabular-nums group-data-[state=active]:bg-primary-foreground/20 group-data-[state=active]:text-primary-foreground"
                            >
                                {categories.length}
                            </Badge>
                        </TabsTrigger>
                        <TabsTrigger value="services">
                            <Sparkles className="size-4" />
                            <span>Services</span>
                            <Badge
                                variant="secondary"
                                className="ml-1 bg-background/80 px-1.5 py-0 text-[11px] text-foreground tabular-nums group-data-[state=active]:bg-primary-foreground/20 group-data-[state=active]:text-primary-foreground"
                            >
                                {services.length}
                            </Badge>
                        </TabsTrigger>
                        <TabsTrigger value="packages">
                            <Package className="size-4" />
                            <span>Packages</span>
                            <Badge
                                variant="secondary"
                                className="ml-1 bg-background/80 px-1.5 py-0 text-[11px] text-foreground tabular-nums group-data-[state=active]:bg-primary-foreground/20 group-data-[state=active]:text-primary-foreground"
                            >
                                {packages.length}
                            </Badge>
                        </TabsTrigger>
                        <TabsTrigger value="addons">
                            <Layers className="size-4" />
                            <span>Add-ons</span>
                            <Badge
                                variant="secondary"
                                className="ml-1 bg-background/80 px-1.5 py-0 text-[11px] text-foreground tabular-nums group-data-[state=active]:bg-primary-foreground/20 group-data-[state=active]:text-primary-foreground"
                            >
                                {addons.length}
                            </Badge>
                        </TabsTrigger>
                    </TabsList>

                    <TabsContent value="categories">
                        <CategoryPartial categories={categories} />
                    </TabsContent>

                    <TabsContent value="services">
                        <ServicePartial
                            categories={categories}
                            services={services}
                        />
                    </TabsContent>

                    <TabsContent value="packages">
                        <PackagePartial
                            services={services}
                            packages={packages}
                        />
                    </TabsContent>

                    <TabsContent value="addons">
                        <AddonPartial addons={addons} />
                    </TabsContent>
                </Tabs>
            </div>
        </>
    );
}

CatalogIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Service Catalog', href: index() },
    ],
};
