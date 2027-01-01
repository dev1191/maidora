import { Head, router } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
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
    const { t } = useTranslation('admin');
    const [search, setSearch] = useState(filters.search);
    const [status, setStatus] = useState(filters.status);
    const hasFilters = search !== '' || status !== '';

    function applyFilters(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        router.get(
            leavesIndex().url,
            {
                'filter[search]': search.trim() || undefined,
                'filter[status]': status || undefined,
            },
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

    const columns = useMemo(() => createLeaveColumns(t), [t]);

    return (
        <>
            <Head title={t('shifts.leaves.title')} />

            <div className="max-w-8xl mx-auto flex w-full flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="space-y-1 border-b border-border pb-5">
                    <h1 className="text-2xl font-semibold tracking-tight">
                        {t('shifts.leaves.title')}
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        {t('shifts.leaves.subtitle')}
                    </p>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>{t('shifts.leaves.card_title')}</CardTitle>
                        <CardDescription>
                            {t('shifts.leaves.card_desc')}
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <AppDataTable
                            columns={columns}
                            data={leaves.data}
                            paginated={leaves}
                            emptyMessage={t('shifts.leaves.empty')}
                            showColumnToggle
                            toolbar={
                                <form
                                    onSubmit={applyFilters}
                                    className="flex flex-wrap items-center gap-2"
                                >
                                    <Input
                                        placeholder={t(
                                            'shifts.leaves.search_placeholder',
                                        )}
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
                                        placeholder={t(
                                            'shifts.leaves.status_all',
                                        )}
                                        options={[
                                            {
                                                value: 'all',
                                                label: t(
                                                    'shifts.leaves.status_all',
                                                ),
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
                                        {t('shifts.leaves.btn_filter')}
                                    </Button>
                                    {hasFilters && (
                                        <Button
                                            type="button"
                                            size="sm"
                                            variant="ghost"
                                            onClick={resetFilters}
                                        >
                                            {t('shifts.leaves.btn_reset')}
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
