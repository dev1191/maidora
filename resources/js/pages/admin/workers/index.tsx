import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';
import { StatusBadge } from '@/components/admin/status-badge';
import {
    DataTablePagination,
    type PaginatedResponse,
} from '@/components/tables/data-table-pagination';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { dashboard } from '@/routes/admin';
import { index, show } from '@/routes/admin/workers';

type WorkerRow = {
    id: number;
    worker_code: string;
    display_name: string;
    phone: string | null;
    approval_status: string;
    availability_status: string;
    home_zone: string | null;
    documents_count: number;
    approved_at: string | null;
    created_at: string | null;
};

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

    function applyFilters(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        router.get(
            index().url,
            { search, status, zone_id: zoneId },
            { preserveState: true, replace: true },
        );
    }

    return (
        <>
            <Head title="Workers" />

            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            Workers
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Review worker onboarding, verification status, and
                            assigned home zones.
                        </p>
                    </div>
                    <div className="flex items-center gap-2">
                        <Button variant="outline" asChild>
                            <a href="/admin/workers/export">Export Excel</a>
                        </Button>
                        <Button asChild>
                            <Link href="/admin/workers/create">Add Worker</Link>
                        </Button>
                    </div>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Worker Directory</CardTitle>
                        <form
                            onSubmit={applyFilters}
                            className="mt-2 flex flex-wrap gap-2"
                        >
                            <Input
                                placeholder="Search code, name, or phone..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="max-w-xs"
                            />
                            <select
                                value={status}
                                onChange={(e) => setStatus(e.target.value)}
                                className="h-9 rounded-md border border-input bg-transparent px-3 text-sm"
                            >
                                <option value="">All approval statuses</option>
                                <option value="pending">pending</option>
                                <option value="approved">approved</option>
                                <option value="rejected">rejected</option>
                                <option value="suspended">suspended</option>
                            </select>
                            <select
                                value={zoneId}
                                onChange={(e) => setZoneId(e.target.value)}
                                className="h-9 rounded-md border border-input bg-transparent px-3 text-sm"
                            >
                                <option value="">All zones</option>
                                {zones.map((z) => (
                                    <option key={z.id} value={String(z.id)}>
                                        {z.name}
                                    </option>
                                ))}
                            </select>
                            <Button type="submit" size="sm" variant="secondary">
                                Filter
                            </Button>
                        </form>
                    </CardHeader>
                    <CardContent className="divide-y">
                        {workers.data.length === 0 ? (
                            <p className="text-sm text-muted-foreground">
                                No workers found.
                            </p>
                        ) : (
                            workers.data.map((worker) => (
                                <div
                                    key={worker.id}
                                    className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm"
                                >
                                    <div>
                                        <p className="font-medium">
                                            {worker.display_name}{' '}
                                            <span className="text-xs text-muted-foreground">
                                                ({worker.worker_code})
                                            </span>
                                        </p>
                                        <p className="text-xs text-muted-foreground">
                                            {worker.phone ?? 'No phone'} ·{' '}
                                            {worker.home_zone ?? 'Unassigned'} ·{' '}
                                            {worker.documents_count} docs
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <StatusBadge
                                            status={worker.approval_status}
                                        />
                                        <StatusBadge
                                            status={worker.availability_status}
                                        />
                                        <Button
                                            asChild
                                            size="sm"
                                            variant="outline"
                                        >
                                            <Link href={show(worker.id)}>
                                                View
                                            </Link>
                                        </Button>
                                    </div>
                                </div>
                            ))
                        )}
                        <DataTablePagination paginated={workers} />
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
