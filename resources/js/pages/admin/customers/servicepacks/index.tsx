import { Head, router } from '@inertiajs/react';
import { useEffect, useMemo, useState } from 'react';
import i18n from '@/i18n';
import { useTranslation } from 'react-i18next';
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
    { value: 'all', label: 'all' },
    { value: 'active', label: 'active' },
    { value: 'pending_payment', label: 'pending_payment' },
    { value: 'exhausted', label: 'exhausted' },
    { value: 'cancelled', label: 'cancelled' },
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
    const { t } = useTranslation('admin');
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
            <Head
                title={t('servicepacks.title', { name: customer.display_name })}
            />

            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            {t('servicepacks.title', {
                                name: customer.display_name,
                            })}
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            {t('servicepacks.subtitle', {
                                email: customer.email ?? 'No email',
                            })}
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
                                {t(`servicepacks.tabs.${tab.value}`)}
                            </TabsTrigger>
                        ))}
                    </TabsList>
                </Tabs>

                <Card>
                    <CardHeader>
                        <CardTitle>
                            {t('servicepacks.purchased_packs')}
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <AppDataTable
                            columns={columns}
                            data={packs.data}
                            paginated={packs}
                            showColumnToggle
                            emptyMessage={t('servicepacks.empty')}
                            loading={tableLoading}
                            toolbar={
                                <form
                                    onSubmit={applyFilters}
                                    className="flex flex-wrap items-center gap-2"
                                >
                                    <AppInput
                                        placeholder={t(
                                            'servicepacks.search_placeholder',
                                        )}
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
                                        {t('servicepacks.btn_search')}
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
                                        {t('servicepacks.btn_reset')}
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
                title={t('servicepacks.dialog.cancel_title')}
                description={
                    cancelTarget
                        ? t('servicepacks.dialog.cancel_confirm', {
                              name: cancelTarget.pack_name,
                          })
                        : undefined
                }
                confirmText={t('servicepacks.dialog.confirm')}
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
                title={t('servicepacks.dialog.delete_title')}
                description={
                    deleteTarget
                        ? t('servicepacks.dialog.delete_confirm', {
                              name: deleteTarget.pack_name,
                          })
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
                title: i18n.t('servicepacks.title', {
                    name: customer?.display_name ?? 'Customer',
                }),
            },
        ],
    };
};
