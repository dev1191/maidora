import { Head } from '@inertiajs/react';
import { Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { AppDataTable } from '@/components/app-datatable';
import { AppSelect } from '@/components/app-select';
import type { PaginatedResponse } from '@/components/tables/data-table-pagination';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { OpenPeriodForm } from './partials/open-period-form';
import { createPeriodColumns, type PeriodRow } from './partials/period-columns';

export default function AdminPayoutPeriodsIndex({
    periods,
    zones,
}: {
    periods: PaginatedResponse<PeriodRow>;
    zones: { id: number; name: string }[];
}) {
    const [search, setSearch] = useState('');
    const [status, setStatus] = useState('all');

    const columns = useMemo(() => createPeriodColumns(), []);

    const filteredPeriods = useMemo(() => {
        const query = search.trim().toLowerCase();
        return periods.data.filter((p) => {
            if (status !== 'all' && p.status !== status) {
                return false;
            }
            if (query === '') {
                return true;
            }
            return (
                p.code.toLowerCase().includes(query) ||
                p.name.toLowerCase().includes(query) ||
                p.zone_name.toLowerCase().includes(query)
            );
        });
    }, [periods.data, search, status]);

    return (
        <>
            <Head title="Payout Periods" />

            <div className="max-w-8xl mx-auto flex w-full flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="border-b border-border pb-5">
                    <h1 className="text-2xl font-semibold tracking-tight">
                        Payout Periods
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Open, calculate (reserve available entries), approve,
                        and close worker payout batches.
                    </p>
                </div>

                <OpenPeriodForm zones={zones} />

                <Card>
                    <CardHeader>
                        <CardTitle>Settlement Batches</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <AppDataTable
                            columns={columns}
                            data={filteredPeriods}
                            paginated={periods}
                            emptyMessage="No payout periods found."
                            toolbar={
                                <div className="flex flex-wrap items-center gap-2">
                                    <div className="relative w-64">
                                        <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                                        <Input
                                            placeholder="Search code, name, or zone..."
                                            value={search}
                                            onChange={(e) =>
                                                setSearch(e.target.value)
                                            }
                                            className="h-10 rounded-[10px] pl-9"
                                        />
                                    </div>
                                    <AppSelect
                                        containerClassName="w-44"
                                        value={status}
                                        onValueChange={setStatus}
                                        placeholder="All statuses"
                                        options={[
                                            {
                                                value: 'all',
                                                label: 'All statuses',
                                            },
                                            { value: 'open', label: 'Open' },
                                            {
                                                value: 'pending_approval',
                                                label: 'Pending approval',
                                            },
                                            {
                                                value: 'approved',
                                                label: 'Approved',
                                            },
                                            {
                                                value: 'closed',
                                                label: 'Closed',
                                            },
                                        ]}
                                    />
                                </div>
                            }
                        />
                    </CardContent>
                </Card>
            </div>
        </>
    );
}
