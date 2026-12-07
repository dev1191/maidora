import { Head, router } from '@inertiajs/react';
import { useState } from 'react';
import { AppButton } from '@/components/app-button';
import { AppInput } from '@/components/app-input';
import { AppSelect } from '@/components/app-select';
import type { PaginatedResponse } from '@/components/tables/data-table-pagination';
import {
    ScheduledBookingList,
    type ScheduledBookingRow,
} from './partials/scheduled-booking-list';
import { ScheduledBookingStats } from './partials/scheduled-booking-stats';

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
    const [search, setSearch] = useState(filters.search);
    const [zoneId, setZoneId] = useState(filters.zone_id);

    function applyFilters(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        router.get(
            '/admin/bookings/scheduled',
            { search, zone_id: zoneId },
            { preserveState: true, replace: true },
        );
    }

    return (
        <>
            <Head title="Scheduled Bookings" />

            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            Scheduled Bookings
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Monitor upcoming scheduled visits, assignment
                            status, and zone coverage.
                        </p>
                    </div>
                    <AppButton variant="outline" size="sm" asChild>
                        <a href="/admin/bookings/export?booking_type=scheduled">
                            Export Excel
                        </a>
                    </AppButton>
                </div>

                <ScheduledBookingStats stats={stats} />

                <form
                    onSubmit={applyFilters}
                    className="flex flex-wrap items-end gap-3"
                >
                    <AppInput
                        containerClassName="w-full sm:w-64"
                        placeholder="Search booking # or customer"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                    <AppSelect
                        containerClassName="w-full sm:w-52"
                        placeholder="All zones"
                        value={zoneId || undefined}
                        onValueChange={setZoneId}
                        options={zones.map((z) => ({
                            label: z.name,
                            value: String(z.id),
                        }))}
                    />
                    <AppButton type="submit" variant="outline">
                        Filter
                    </AppButton>
                </form>

                <ScheduledBookingList bookings={bookings} />
            </div>
        </>
    );
}
