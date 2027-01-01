import { Head, Link, router } from '@inertiajs/react';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AppDataTable } from '@/components/app-datatable';
import { AppSelect } from '@/components/app-select';
import type { PaginatedResponse } from '@/components/tables/data-table-pagination';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { dashboard } from '@/routes/admin';
import { index } from '@/routes/admin/workers';
import { createWorkerColumns, type WorkerRow } from './partials/worker-columns';

type Props = {
    workers: PaginatedResponse<WorkerRow>;
    zones: Array<{ id: number; name: string }>;
    services: Array<{ id: number; name: string }>;
    compensationPlans: Array<{ id: number; name: string }>;
    documentTypes: Array<{ id: number; name: string }>;
    filters: { search: string; status: string; zone_id: string };
};

export default function WorkersIndex({ workers, zones, filters }: Props) {
    const [search, setSearch] = useState(filters.search);
    const [status, setStatus] = useState(filters.status);
    const [zoneId, setZoneId] = useState(filters.zone_id);
    const [tableLoading, setTableLoading] = useState(false);

    function submitFilters(nextStatus = status) {
        const params = new URLSearchParams();
        if (search !== '') params.set('filter[search]', search);
        if (nextStatus !== '') params.set('filter[status]', nextStatus);
        if (zoneId !== '') params.set('filter[zone_id]', zoneId);
        setTableLoading(true);
        router.get(
            params.size ? `${index().url}?${params}` : index().url,
            {},
            {
                preserveState: true,
                replace: true,
                onSuccess: () => setTableLoading(false),
                onError: () => setTableLoading(false),
            },
        );
    }

    function applyFilters(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        submitFilters(status);
    }

    const columns = useMemo(() => createWorkerColumns(), []);
    const { t } = useTranslation('admin');

    return (
        <>
            <Head title={t('workers.title')} />

            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            {t('workers.title')}
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            {t('workers.subtitle')}
                        </p>
                    </div>
                    <div className="flex items-center gap-2">
                        <Button variant="outline" asChild>
                            <a href="/admin/workers/export">
                                {t('workers.export_excel')}
                            </a>
                        </Button>
                        <Button asChild>
                            <Link href="/admin/workers/create">
                                {t('workers.add_worker')}
                            </Link>
                        </Button>
                    </div>
                </div>

                <Tabs
                    value={status || 'all'}
                    onValueChange={(value) => {
                        const next = value === 'all' ? '' : value;
                        setStatus(next);
                        submitFilters(next);
                    }}
                >
                    <TabsList>
                        {[
                            { value: 'all', label: 'All' },
                            { value: 'pending', label: 'Pending' },
                            { value: 'approved', label: 'Approved' },
                            { value: 'rejected', label: 'Rejected' },
                            { value: 'suspended', label: 'Suspended' },
                        ].map((tab) => (
                            <TabsTrigger key={tab.value} value={tab.value}>
                                {tab.label}
                            </TabsTrigger>
                        ))}
                    </TabsList>
                </Tabs>

                <Card>
                    <CardHeader>
                        <CardTitle>Worker Directory</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <AppDataTable
                            columns={columns}
                            data={workers.data}
                            paginated={workers}
                            emptyMessage="No workers found."
                            loading={tableLoading}
                            toolbar={
                                <form
                                    onSubmit={applyFilters}
                                    className="flex flex-wrap items-center gap-2"
                                >
                                    <Input
                                        placeholder="Search code, name, or phone..."
                                        value={search}
                                        onChange={(e) =>
                                            setSearch(e.target.value)
                                        }
                                        className="w-60"
                                    />
                                    <AppSelect
                                        containerClassName="w-44"
                                        value={zoneId || 'all'}
                                        onValueChange={(value) =>
                                            setZoneId(
                                                value === 'all' ? '' : value,
                                            )
                                        }
                                        placeholder="All zones"
                                        options={[
                                            {
                                                value: 'all',
                                                label: 'All zones',
                                            },
                                            ...zones.map((z) => ({
                                                value: String(z.id),
                                                label: z.name,
                                            })),
                                        ]}
                                    />
                                    <Button
                                        type="submit"
                                        size="sm"
                                        variant="secondary"
                                    >
                                        Filter
                                    </Button>
                                </form>
                            }
                        />
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

WorkersIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Workers', href: index() },
    ],
};
