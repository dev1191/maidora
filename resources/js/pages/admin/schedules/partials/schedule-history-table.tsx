import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AppButton } from '@/components/app-button';
import { AppInput } from '@/components/app-input';
import {
    DataTablePagination,
    type PaginatedResponse,
} from '@/components/tables/data-table-pagination';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { formatDuration, type RunRecord } from './types';

function statusBadge(
    status: RunRecord['status'],
    t: (key: string) => string,
) {
    if (status === 'finished') {
        return <Badge variant="success">{t('schedules.status.passed')}</Badge>;
    }
    if (status === 'failed') {
        return (
            <Badge variant="destructive">{t('schedules.status.failed')}</Badge>
        );
    }
    return <Badge variant="secondary">{t('schedules.status.running')}</Badge>;
}

const STATUS_FILTERS = ['all', 'finished', 'failed', 'running'] as const;

export function ScheduleHistoryTable({
    runs,
}: {
    runs: PaginatedResponse<RunRecord>;
}) {
    const { t } = useTranslation('admin');
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState<string>('all');

    const filtered = useMemo(() => {
        const q = search.trim().toLowerCase();

        return runs.data.filter((run) => {
            const matchesStatus =
                statusFilter === 'all' || run.status === statusFilter;

            const matchesSearch =
                !q ||
                (run.task_name ?? '').toLowerCase().includes(q) ||
                (run.output ?? '').toLowerCase().includes(q) ||
                (run.error ?? '').toLowerCase().includes(q) ||
                run.triggered_by.toLowerCase().includes(q);

            return matchesStatus && matchesSearch;
        });
    }, [runs.data, search, statusFilter]);

    return (
        <Card>
            <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <CardTitle className="text-base">
                    {t('schedules.history.title')} ({filtered.length})
                </CardTitle>
                <div className="flex flex-wrap items-center gap-2">
                    <AppInput
                        placeholder={t('schedules.history.col_task')}
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-56"
                    />
                    <div className="flex flex-wrap items-center gap-1.5">
                        {STATUS_FILTERS.map((key) => (
                            <AppButton
                                key={key}
                                type="button"
                                size="sm"
                                variant={
                                    statusFilter === key ? 'default' : 'outline'
                                }
                                onClick={() => setStatusFilter(key)}
                            >
                                {key === 'all'
                                    ? t('schedules.filters.all')
                                    : key === 'finished'
                                      ? t('schedules.status.passed')
                                      : key === 'failed'
                                        ? t('schedules.status.failed')
                                        : t('schedules.status.running')}
                            </AppButton>
                        ))}
                    </div>
                </div>
            </CardHeader>
            <CardContent className="p-0">
                <div className="overflow-x-auto">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>
                                    {t('schedules.history.col_task')}
                                </TableHead>
                                <TableHead>
                                    {t('schedules.history.col_source')}
                                </TableHead>
                                <TableHead>
                                    {t('schedules.history.col_started_at')}
                                </TableHead>
                                <TableHead>
                                    {t('schedules.history.col_duration')}
                                </TableHead>
                                <TableHead>
                                    {t('schedules.history.col_status')}
                                </TableHead>
                                <TableHead>
                                    {t('schedules.history.col_output')}
                                </TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filtered.length === 0 ? (
                                <TableRow>
                                    <TableCell
                                        colSpan={6}
                                        className="h-20 text-center text-muted-foreground"
                                    >
                                        {t('schedules.history.empty')}
                                    </TableCell>
                                </TableRow>
                            ) : (
                                filtered.map((run) => (
                                    <TableRow key={run.id}>
                                        <TableCell className="font-mono text-xs font-medium">
                                            {run.task_name}
                                        </TableCell>
                                        <TableCell>
                                            <Badge
                                                variant="outline"
                                                className="capitalize"
                                            >
                                                {run.triggered_by}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-xs whitespace-nowrap tabular-nums">
                                            {run.started_at ?? '—'}
                                        </TableCell>
                                        <TableCell className="text-xs tabular-nums">
                                            {formatDuration(run.duration_ms)}
                                        </TableCell>
                                        <TableCell>
                                            {statusBadge(run.status, t)}
                                        </TableCell>
                                        <TableCell className="max-w-md font-mono text-xs text-muted-foreground">
                                            {run.error ? (
                                                <span className="line-clamp-2 text-destructive">
                                                    {run.error}
                                                </span>
                                            ) : (
                                                <span className="line-clamp-2">
                                                    {run.output ?? '—'}
                                                </span>
                                            )}
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </div>
                {runs.links.length > 3 && (
                    <div className="border-t border-border p-4">
                        <DataTablePagination paginated={runs} />
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
