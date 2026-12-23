import { Head, router } from '@inertiajs/react';
import { useMemo, useState } from 'react';
import { AppDataTable } from '@/components/app-datatable';
import { AppSelect } from '@/components/app-select';
import type { PaginatedResponse } from '@/components/tables/data-table-pagination';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { index as leavesIndex } from '@/routes/admin/shifts/leaves';
import { createLeaveColumns, type LeaveRow } from './partials/leave-columns';

export default function AdminShiftLeavesIndex({
    leaves,
    filters,
    statuses,
}: {
    leaves: PaginatedResponse<LeaveRow>;
    filters: { search: string; status: string };
    statuses: string[];
}) {
    const [search, setSearch] = useState(filters.search);
    const [status, setStatus] = useState(filters.status);
    const hasFilters = search !== '' || status !== '';

    function applyFilters(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const params = new URLSearchParams();
        if (search !== '') params.set('filter[search]', search);
        if (status !== '') params.set('filter[status]', status);
        router.get(
            params.size ? `${leavesIndex().url}?${params}` : leavesIndex().url,
            {},
            { preserveState: true, replace: true },
        );
    }

    function resetFilters() {
        setSearch('');
        setStatus('');
        router.get(
            leavesIndex().url,
            {},
            { preserveState: true, replace: true },
        );
    }

    const columns = useMemo(() => createLeaveColumns(), []);

    return (
        <>
            <Head title="Worker Leave Requests" />

            <div className="mx-auto flex w-full max-w-8xl flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="space-y-1 border-b border-border pb-5">
                    <h1 className="text-2xl font-semibold tracking-tight">
                        Worker Leave Requests
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Review and approve or reject worker time-off requests.
                    </p>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Leave Requests</CardTitle>
                        <CardDescription>
                            Recent time-off requests from workers.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <AppDataTable
                            columns={columns}
                            data={leaves.data}
                            paginated={leaves}
                            emptyMessage="No leave requests found."
                            showColumnToggle
                            toolbar={
                                <form
                                    onSubmit={applyFilters}
                                    className="flex flex-wrap items-center gap-2"
                                >
                                    <Input
                                        placeholder="Search name, code, or reason..."
                                        value={search}
                                        onChange={(e) =>
                                            setSearch(e.target.value)
                                        }
                                        className="w-64"
                                    />
                                    <AppSelect
                                        containerClassName="w-44"
                                        value={status || 'all'}
                                        onValueChange={(value) =>
                                            setStatus(
                                                value === 'all' ? '' : value,
                                            )
                                        }
                                        placeholder="All statuses"
                                        options={[
                                            {
                                                value: 'all',
                                                label: 'All statuses',
                                            },
                                            ...statuses.map((s) => ({
                                                value: s,
                                                label: s,
                                            })),
                                        ]}
                                    />
                                    <Button
                                        type="submit"
                                        size="sm"
                                        variant="secondary"
                                    >
                                        Filter
                                    </Button>
                                    {hasFilters && (
                                        <Button
                                            type="button"
                                            size="sm"
                                            variant="ghost"
                                            onClick={resetFilters}
                                        >
                                            Reset
                                        </Button>
                                    )}
                                </form>
                            }
                        />
                    </CardContent>
                </Card>
            </div>
        </>
    );
}
