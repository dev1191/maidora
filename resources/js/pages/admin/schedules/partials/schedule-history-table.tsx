import { useTranslation } from 'react-i18next';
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

export function ScheduleHistoryTable({ runs }: { runs: RunRecord[] }) {
    const { t } = useTranslation('admin');

    return (
        <Card>
            <CardHeader>
                <CardTitle className="text-base">
                    {t('schedules.history.title')}
                </CardTitle>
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
                            {runs.length === 0 ? (
                                <TableRow>
                                    <TableCell
                                        colSpan={6}
                                        className="h-20 text-center text-muted-foreground"
                                    >
                                        {t('schedules.history.empty')}
                                    </TableCell>
                                </TableRow>
                            ) : (
                                runs.map((run) => (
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
            </CardContent>
        </Card>
    );
}
