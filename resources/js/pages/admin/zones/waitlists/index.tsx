import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import i18n from '@/i18n';
import { AppDataTable } from '@/components/app-datatable';
import type { PaginatedResponse } from '@/components/tables/data-table-pagination';
import { dashboard } from '@/routes/admin';
import zones from '@/routes/admin/zones';

type WaitlistRow = {
    id: number;
    user_id: number | null;
    user_name: string | null;
    user_phone: string | null;
    user_email: string | null;
    phone: string | null;
    pincode: string | null;
    latitude: number;
    longitude: number;
    created_at: string;
};

export default function ZoneWaitlistsIndex({
    waitlists,
}: {
    waitlists: PaginatedResponse<WaitlistRow>;
}) {
    const { t } = useTranslation('admin');
    const columns = useMemo(
        () => [
            {
                accessorKey: 'user_name',
                header: t('zones.waitlists.columns.customer'),
                cell: ({ row }: { row: { original: WaitlistRow } }) => {
                    const rowData = row.original;
                    return (
                        <div className="flex flex-col">
                            <span className="font-medium">
                                {rowData.user_name ||
                                    t('zones.waitlists.guest')}
                            </span>
                            <span className="text-xs text-muted-foreground">
                                {rowData.user_phone || rowData.phone || '—'}
                            </span>
                        </div>
                    );
                },
            },
            {
                accessorKey: 'pincode',
                header: t('zones.waitlists.columns.pincode'),
                cell: ({ row }: { row: { original: WaitlistRow } }) => (
                    <span className="tabular-nums">
                        {row.original.pincode || '—'}
                    </span>
                ),
            },
            {
                accessorKey: 'latitude',
                header: t('zones.waitlists.columns.coordinates'),
                cell: ({ row }: { row: { original: WaitlistRow } }) => {
                    const rowData = row.original;
                    return (
                        <span className="text-xs tabular-nums">
                            {rowData.latitude.toFixed(4)},{' '}
                            {rowData.longitude.toFixed(4)}
                        </span>
                    );
                },
            },
            {
                accessorKey: 'created_at',
                header: t('zones.waitlists.columns.requested_at'),
                cell: ({ row }: { row: { original: WaitlistRow } }) => (
                    <span className="text-sm text-muted-foreground tabular-nums">
                        {row.original.created_at}
                    </span>
                ),
            },
        ],
        [t],
    );

    return (
        <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">
                        {t('zones.waitlists.title')}
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        {t('zones.waitlists.subtitle')}
                    </p>
                </div>
            </div>

            <AppDataTable
                columns={columns}
                data={waitlists.data}
                paginated={waitlists}
                showColumnToggle
                emptyMessage={t('zones.waitlists.empty')}
            />
        </div>
    );
}

ZoneWaitlistsIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: i18n.t('zones.title'), href: zones.index() },
        { title: i18n.t('zones.waitlists.title'), href: '' },
    ],
};
