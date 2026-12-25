import { Head, router } from '@inertiajs/react';
import { useMemo } from 'react';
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
    const columns = useMemo(
        () => [
            {
                accessorKey: 'user_name',
                header: 'Customer',
                cell: ({ row }: { row: { original: WaitlistRow } }) => {
                    const rowData = row.original;
                    return (
                        <div className="flex flex-col">
                            <span className="font-medium">
                                {rowData.user_name || 'Guest'}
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
                header: 'Pincode',
                cell: ({ row }: { row: { original: WaitlistRow } }) => (
                    <span className="tabular-nums">
                        {row.original.pincode || '—'}
                    </span>
                ),
            },
            {
                accessorKey: 'latitude',
                header: 'Coordinates',
                cell: ({ row }: { row: { original: WaitlistRow } }) => {
                    const rowData = row.original;
                    return (
                        <span className="tabular-nums text-xs">
                            {rowData.latitude.toFixed(4)},{' '}
                            {rowData.longitude.toFixed(4)}
                        </span>
                    );
                },
            },
            {
                accessorKey: 'created_at',
                header: 'Requested At',
                cell: ({ row }: { row: { original: WaitlistRow } }) => (
                    <span className="tabular-nums text-sm text-muted-foreground">
                        {row.original.created_at}
                    </span>
                ),
            },
        ],
        [],
    );

    return (
        <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">
                        Waitlist Signups
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Customers who requested notifications for areas not yet
                        served.
                    </p>
                </div>
            </div>

            <AppDataTable
                columns={columns}
                data={waitlists.data}
                paginated={waitlists}
                showColumnToggle
                emptyMessage="No waitlist signups yet."
            />
        </div>
    );
}

ZoneWaitlistsIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Service Zones', href: zones.index() },
        { title: 'Waitlist Signups', href: '' },
    ],
};
