import { Play } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AppButton } from '@/components/app-button';
import { AppInput } from '@/components/app-input';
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
import { describeCron, formatDuration, type ScheduledTask } from './types';

function statusBadge(
    status: string | undefined,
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
    if (status === 'running') {
        return (
            <Badge variant="secondary">{t('schedules.status.running')}</Badge>
        );
    }
    return <Badge variant="outline">{t('schedules.status.never')}</Badge>;
}

const FILTERS = ['all', 'finished', 'failed', 'never'] as const;

export function ScheduleTasksTable({
    tasks,
    runningCommand,
    onRunNow,
}: {
    tasks: ScheduledTask[];
    runningCommand: string | null;
    onRunNow: (command: string) => void;
}) {
    const { t } = useTranslation('admin');
    const [statusFilter, setStatusFilter] = useState<string>('all');
    const [search, setSearch] = useState('');

    const filtered = useMemo(() => {
        const q = search.trim().toLowerCase();

        return tasks.filter((task) => {
            const matchesStatus =
                statusFilter === 'all'
                    ? true
                    : statusFilter === 'never'
                      ? !task.last_run
                      : task.last_run?.status === statusFilter;

            const matchesSearch =
                !q ||
                task.name.toLowerCase().includes(q) ||
                (task.command ?? '').toLowerCase().includes(q) ||
                task.expression.toLowerCase().includes(q);

            return matchesStatus && matchesSearch;
        });
    }, [tasks, statusFilter, search]);

    return (
        <Card>
            <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <CardTitle className="text-base">
                    {t('schedules.tasks.title', { count: filtered.length })}
                </CardTitle>
                <div className="flex flex-wrap items-center gap-2">
                    <AppInput
                        placeholder={t('schedules.tasks.col_task')}
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-56"
                    />
                    <div className="flex flex-wrap items-center gap-1.5">
                        {FILTERS.map((key) => (
                            <AppButton
                                key={key}
                                type="button"
                                size="sm"
                                variant={
                                    statusFilter === key ? 'default' : 'outline'
                                }
                                onClick={() => setStatusFilter(key)}
                            >
                                {t(`schedules.filters.${key}`)}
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
                                    {t('schedules.tasks.col_task')}
                                </TableHead>
                                <TableHead>
                                    {t('schedules.tasks.col_schedule')}
                                </TableHead>
                                <TableHead>
                                    {t('schedules.tasks.col_next_due')}
                                </TableHead>
                                <TableHead>
                                    {t('schedules.tasks.col_last_run')}
                                </TableHead>
                                <TableHead>
                                    {t('schedules.tasks.col_duration')}
                                </TableHead>
                                <TableHead>
                                    {t('schedules.tasks.col_status')}
                                </TableHead>
                                <TableHead className="text-right">
                                    {t('schedules.tasks.col_action')}
                                </TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filtered.length === 0 ? (
                                <TableRow>
                                    <TableCell
                                        colSpan={7}
                                        className="h-20 text-center text-muted-foreground"
                                    >
                                        {t('schedules.tasks.empty')}
                                    </TableCell>
                                </TableRow>
                            ) : (
                                filtered.map((task) => (
                                    <TableRow key={task.name}>
                                        <TableCell>
                                            <div className="font-mono text-xs font-medium text-foreground">
                                                {task.name}
                                            </div>
                                            {task.last_run?.error && (
                                                <p className="mt-1 max-w-sm truncate text-xs text-destructive">
                                                    {task.last_run.error}
                                                </p>
                                            )}
                                        </TableCell>
                                        <TableCell>
                                            <div className="text-xs font-medium">
                                                {describeCron(task.expression)}
                                            </div>
                                            <div className="font-mono text-[11px] text-muted-foreground">
                                                {task.expression}
                                            </div>
                                        </TableCell>
                                        <TableCell className="text-xs whitespace-nowrap tabular-nums">
                                            {task.next_due_at ?? '—'}
                                        </TableCell>
                                        <TableCell className="text-xs whitespace-nowrap tabular-nums">
                                            {task.last_run?.started_at ?? '—'}
                                        </TableCell>
                                        <TableCell className="text-xs tabular-nums">
                                            {formatDuration(
                                                task.last_run?.duration_ms,
                                            )}
                                        </TableCell>
                                        <TableCell>
                                            {statusBadge(
                                                task.last_run?.status,
                                                t,
                                            )}
                                        </TableCell>
                                        <TableCell className="text-right">
                                            {task.can_run && task.command && (
                                                <AppButton
                                                    type="button"
                                                    size="sm"
                                                    variant="outline"
                                                    disabled={
                                                        runningCommand ===
                                                        task.command
                                                    }
                                                    onClick={() =>
                                                        onRunNow(task.command!)
                                                    }
                                                >
                                                    <Play className="mr-1 h-3 w-3" />
                                                    {runningCommand ===
                                                    task.command
                                                        ? t(
                                                              'schedules.tasks.running',
                                                          )
                                                        : t(
                                                              'schedules.tasks.run_now',
                                                          )}
                                                </AppButton>
                                            )}
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </div>
            </CardContent>
        </Card>
    );
}
