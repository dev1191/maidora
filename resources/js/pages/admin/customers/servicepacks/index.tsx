import { Head, router } from '@inertiajs/react';
import { useEffect, useMemo, useState } from 'react';
import { AppAlertDialog } from '@/components/app-alert-dialog';
import { AppButton } from '@/components/app-button';
import { AppDataTable } from '@/components/app-datatable';
import { AppInput } from '@/components/app-input';
import type { PaginatedResponse } from '@/components/tables/data-table-pagination';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { dashboard, index } from '@/routes/admin';
import { servicepacks as customerServicepacksRoute } from '@/routes/admin/customers';
import {
    getCustomerServicepackColumns,
    type CustomerServicepackRow,
} from './partials/customer-servicepack-columns';
import type { CustomerRow } from '../partials/types';

const STATUS_TABS = [
    { value: 'all', label: 'All' },
    { value: 'active', label: 'Active' },
    { value: 'pending_payment', label: 'Pending Payment' },
    { value: 'exhausted', label: 'Exhausted' },
    { value: 'cancelled', label: 'Cancelled' },
];

export default function CustomerServicepacksIndex({
    customer,
    packs,
    filters,
}: {
    customer: CustomerRow;
    packs: PaginatedResponse<CustomerServicepackRow>;
    filters: { search: string; status: string };
}) {
    const [search, setSearch] = useState(filters.search ?? '');
    const [status, setStatus] = useState(filters.status || 'all');
    const [cancelTarget, setCancelTarget] =
        useState<CustomerServicepackRow | null>(null);
    const [deleteTarget, setDeleteTarget] =
        useState<CustomerServicepackRow | null>(null);
    const [processing, setProcessing] = useState(false);
    const [tableLoading, setTableLoading] = useState(false);

    useEffect(() => {
        setStatus(filters.status || 'all');
    }, [filters.status]);

    function navigateFilters(overrides: { search?: string; status?: string }) {
        const nextSearch = overrides.search ?? search;
        const nextStatus = overrides.status ?? status;

        setTableLoading(true);
        router.get(
            customerServicepacksRoute(customer.id).url,
            {
                'filter[search]': nextSearch.trim() || undefined,
                'filter[status]':
                    nextStatus && nextStatus !== 'all' ? nextStatus : undefined,
            },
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
        navigateFilters({ search });
    }

    function handleConfirmCancel() {
        if (!cancelTarget) {
            return;
        }

        setProcessing(true);
        router.post(
            `/admin/customers/${customer.id}/servicepacks/${cancelTarget.id}/cancel`,
            {},
            {
                preserveScroll: true,
                onSuccess: () => setCancelTarget(null),
                onFinish: () => setProcessing(false),
            },
        );
    }

    function handleConfirmDelete() {
        if (!deleteTarget) {
            return;
        }

        setProcessing(true);
        router.delete(
            `/admin/customers/${customer.id}/servicepacks/${deleteTarget.id}`,
            {
                preserveScroll: true,
                onSuccess: () => setDeleteTarget(null),
                onFinish: () => setProcessing(false),
            },
        );
    }

    const columns = useMemo(
        () =>
            getCustomerServicepackColumns({
                onCancel: (pack) => setCancelTarget(pack),
                onDelete: (pack) => setDeleteTarget(pack),
            }),
        [],
    );

    return (
        <>
            <Head title={`Service Packs - ${customer.display_name}`} />

            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            {customer.display_name}'s Service Packs
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Purchased packs and visit balances for{' '}
                            {customer.email ?? 'No email'}
                        </p>
                    </div>
                </div>

                <Tabs
                    value={status}
                    onValueChange={(value) => {
                        setStatus(value);
                        navigateFilters({ status: value });
                    }}
                    className="w-full space-y-4"
                >
                    <TabsList className="flex h-auto flex-wrap justify-start">
                        {STATUS_TABS.map((tab) => (
                            <TabsTrigger key={tab.value} value={tab.value}>
                                {tab.label}
                            </TabsTrigger>
                        ))}
                    </TabsList>
                </Tabs>

                <Card>
                    <CardHeader>
                        <CardTitle>Purchased Packs</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <AppDataTable
                            columns={columns}
                            data={packs.data}
                            paginated={packs}
                            showColumnToggle
                            emptyMessage="No service packs found."
                            loading={tableLoading}
                            toolbar={
                                <form
                                    onSubmit={applyFilters}
                                    className="flex flex-wrap items-center gap-2"
                                >
                                    <AppInput
                                        placeholder="Search pack name..."
                                        value={search}
                                        onChange={(e) =>
                                            setSearch(e.target.value)
                                        }
                                        className="w-64"
                                    />
                                    <AppButton
                                        type="submit"
                                        size="sm"
                                        variant="secondary"
                                    >
                                        Search
                                    </AppButton>
                                    <AppButton
                                        type="button"
                                        size="sm"
                                        variant="outline"
                                        onClick={() => {
                                            setSearch('');
                                            setStatus('all');
                                            navigateFilters({
                                                search: '',
                                                status: 'all',
                                            });
                                        }}
                                    >
                                        Reset
                                    </AppButton>
                                </form>
                            }
                        />
                    </CardContent>
                </Card>
            </div>

            <AppAlertDialog
                open={cancelTarget !== null}
                onOpenChange={(open) => {
                    if (!open) {
                        setCancelTarget(null);
                    }
                }}
                title="Cancel Service Pack"
                description={
                    cancelTarget
                        ? `Cancel "${cancelTarget.pack_name}" and set remaining visits to 0?`
                        : undefined
                }
                confirmText="Cancel Pack"
                confirmVariant="destructive"
                loading={processing}
                onConfirm={handleConfirmCancel}
            />

            <AppAlertDialog
                open={deleteTarget !== null}
                onOpenChange={(open) => {
                    if (!open) {
                        setDeleteTarget(null);
                    }
                }}
                title="Delete Service Pack"
                description={
                    deleteTarget
                        ? `Permanently delete "${deleteTarget.pack_name}"? This action cannot be undone.`
                        : undefined
                }
                loading={processing}
                onConfirm={handleConfirmDelete}
            />
        </>
    );
}

CustomerServicepacksIndex.layout = (props: {
    customer?: CustomerRow | null;
}) => {
    const customer = props.customer;
    return {
        breadcrumbs: [
            { title: 'Dashboard', href: dashboard() },
            { title: 'Customers', href: index() },
            {
                title: `Service Packs - ${customer?.display_name ?? 'Customer'}`,
            },
        ],
    };
};
