import { Head, router } from '@inertiajs/react';
import { useMemo, useState } from 'react';
import { AppAlertDialog } from '@/components/app-alert-dialog';
import { AppDataTable } from '@/components/app-datatable';
import type { PaginatedResponse } from '@/components/tables/data-table-pagination';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { dashboard, index } from '@/routes/admin';
import { servicepacks as customerServicepacksRoute } from '@/routes/admin/customers';
import {
    getCustomerServicepackColumns,
    type CustomerServicepackRow,
} from './partials/customer-servicepack-columns';
import type { CustomerRow } from '../partials/types';

export default function CustomerServicepacksIndex({
    customer,
    packs,
    filters,
}: {
    customer: CustomerRow;
    packs: PaginatedResponse<CustomerServicepackRow>;
    filters: { search: string; status: string };
}) {
    const [search, setSearch] = useState(filters.search);
    const [status, setStatus] = useState(filters.status);
    const [cancelTarget, setCancelTarget] =
        useState<CustomerServicepackRow | null>(null);
    const [deleteTarget, setDeleteTarget] =
        useState<CustomerServicepackRow | null>(null);
    const [processing, setProcessing] = useState(false);
    const [tableLoading, setTableLoading] = useState(false);

    function applyFilters(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setTableLoading(true);
        router.get(
            customerServicepacksRoute(customer.id).url,
            { search, status },
            {
                preserveState: true,
                replace: true,
                onSuccess: () => setTableLoading(false),
                onError: () => setTableLoading(false),
            },
        );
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
                                    <Input
                                        placeholder="Search pack name..."
                                        value={search}
                                        onChange={(e) =>
                                            setSearch(e.target.value)
                                        }
                                        className="h-9 w-64"
                                    />
                                    <Select
                                        value={status || '__all'}
                                        onValueChange={(value) =>
                                            setStatus(
                                                value === '__all' ? '' : value,
                                            )
                                        }
                                    >
                                        <SelectTrigger className="h-9 w-48">
                                            <SelectValue placeholder="All statuses" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="__all">
                                                All statuses
                                            </SelectItem>
                                            <SelectItem value="active">
                                                Active
                                            </SelectItem>
                                            <SelectItem value="pending_payment">
                                                Pending Payment
                                            </SelectItem>
                                            <SelectItem value="exhausted">
                                                Exhausted
                                            </SelectItem>
                                            <SelectItem value="cancelled">
                                                Cancelled
                                            </SelectItem>
                                        </SelectContent>
                                    </Select>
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
                confirmLabel="Cancel Pack"
                variant="destructive"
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
