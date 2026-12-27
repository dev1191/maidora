import { Head } from '@inertiajs/react';
import { Download } from 'lucide-react';
import { AppButton } from '@/components/app-button';
import type { PaginatedResponse } from '@/components/tables/data-table-pagination';
import {
    ScheduledBookingList,
    type ScheduledBookingRow,
} from './partials/scheduled-booking-list';

type Props = {
    stats: {
        total: number;
        today: number;
        confirmed: number;
        unassigned: number;
    };
    bookings: PaginatedResponse<ScheduledBookingRow>;
    zones: Array<{ id: number; name: string }>;
    filters: {
        search: string;
        status: string;
        zone_id: string;
    };
};

export default function ScheduledBookingsPage({
    stats,
    bookings,
    zones,
    filters,
}: Props) {
    const summary = [
        { label: 'Total scheduled', value: String(stats.total) },
        { label: 'Due today', value: String(stats.today) },
        { label: 'Confirmed', value: String(stats.confirmed) },
        { label: 'Unassigned', value: String(stats.unassigned) },
    ];

    return (
        <>
            <Head title="Scheduled Bookings" />

            <div className="max-w-8xl mx-auto flex w-full flex-1 flex-col gap-8 p-4 md:p-6">
                <header className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-6">
                    <div className="space-y-2">
                        <h1 className="min-w-0 text-3xl font-semibold tracking-tight [overflow-wrap:break-word] text-foreground">
                            Scheduled bookings
                        </h1>
                        <p className="max-w-2xl text-sm text-muted-foreground">
                            Monitor upcoming scheduled visits, assignment
                            status, and zone coverage.
                        </p>
                    </div>
                    <AppButton variant="outline" size="sm" asChild>
                        <a
                            href="/admin/bookings/export?booking_type=scheduled"
                            className="inline-flex items-center gap-1.5"
                        >
                            <Download className="size-4" />
                            Export Excel
                        </a>
                    </AppButton>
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

                <ScheduledBookingList
                    bookings={bookings}
                    zones={zones}
                    filters={filters}
                />
            </div>
        </>
    );
}
