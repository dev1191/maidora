import { Head, router } from '@inertiajs/react';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AppDataTable } from '@/components/app-datatable';
import type { PaginatedResponse } from '@/components/tables/data-table-pagination';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { dashboard } from '@/routes/admin';
import { edit, index } from '@/routes/admin/customers';
import { getCustomerColumns } from './partials/customer-columns';
import { DeleteCustomerDialog } from './partials/delete-customer-dialog';
import type { CustomerRow } from './partials/types';

export default function CustomersIndex({
    customers,
    filters,
}: {
    customers: PaginatedResponse<CustomerRow>;
    filters: { search: string; status: string };
}) {
    const [search, setSearch] = useState(filters.search);
    const [status, setStatus] = useState(filters.status);
    const [deletingCustomer, setDeletingCustomer] =
        useState<CustomerRow | null>(null);
    const [tableLoading, setTableLoading] = useState(false);

    function applyFilters(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setTableLoading(true);
        router.get(
            index().url,
            { search, status },
            {
                preserveState: true,
                replace: true,
                onSuccess: () => setTableLoading(false),
                onError: () => setTableLoading(false),
            },
        );
    }

    const columns = useMemo(
        () =>
            getCustomerColumns({
                onEdit: (customer) => router.visit(edit.url(customer.id)),
                onDelete: setDeletingCustomer,
            }),
        [],
    );

    const { t } = useTranslation('admin');

    return (
        <>
            <Head title={t('customers.title')} />

            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            {t('customers.title')}
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            {t('customers.subtitle')}
                        </p>
                    </div>
                    <Button variant="outline" asChild>
                        <a href="/admin/customers/export">
                            {t('customers.export_excel')}
                        </a>
                    </Button>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>{t('customers.directory')}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <AppDataTable
                            columns={columns}
                            data={customers.data}
                            paginated={customers}
                            showColumnToggle
                            emptyMessage={t('customers.empty')}
                            loading={tableLoading}
                            toolbar={
                                <form
                                    onSubmit={applyFilters}
                                    className="flex flex-wrap items-center gap-2"
                                >
                                    <Input
                                        placeholder="Search name, phone, email..."
                                        value={search}
                                        onChange={(e) =>
                                            setSearch(e.target.value)
                                        }
                                        className="h-9 w-64"
                                    />
                                    <select
                                        value={status}
                                        onChange={(e) =>
                                            setStatus(e.target.value)
                                        }
                                        className="h-9 rounded-md border border-input bg-transparent px-3 text-sm"
                                    >
                                        <option value="">All statuses</option>
                                        <option value="active">active</option>
                                        <option value="blocked">blocked</option>
                                    </select>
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

            <DeleteCustomerDialog
                customer={deletingCustomer}
                onClose={() => setDeletingCustomer(null)}
            />
        </>
    );
}

CustomersIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Customers', href: index() },
    ],
};
