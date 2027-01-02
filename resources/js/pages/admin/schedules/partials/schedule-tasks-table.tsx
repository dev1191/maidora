import { Play } from 'lucide-react';
import { useMemo, useState } from 'react';
import { AppButton } from '@/components/app-button';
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

function statusBadge(status: string | undefined) {
    if (status === 'finished') {
        return <Badge variant="success">Passed</Badge>;
    }
    if (status === 'failed') {
        return <Badge variant="destructive">Failed</Badge>;
    }
    if (status === 'running') {
        return <Badge variant="secondary">Running</Badge>;
    }
    return <Badge variant="outline">Never run</Badge>;
}

const FILTERS = [
    { key: 'all', label: 'All' },
    { key: 'finished', label: 'Healthy' },
    { key: 'failed', label: 'Failed' },
    { key: 'never', label: 'Never run' },
] as const;

export function ScheduleTasksTable({
    tasks,
    runningCommand,
    onRunNow,
}: {
    tasks: ScheduledTask[];
    runningCommand: string | null;
    onRunNow: (command: string) => void;
}) {
    const [statusFilter, setStatusFilter] = useState<string>('all');

    const filtered = useMemo(() => {
        if (statusFilter === 'all') {
            return tasks;
        }
        if (statusFilter === 'never') {
            return tasks.filter((t) => !t.last_run);
        }
        return tasks.filter((t) => t.last_run?.status === statusFilter);
    }, [tasks, statusFilter]);

    return (
        <Card>
            <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <CardTitle className="text-base">
                    Registered Scheduled Tasks ({filtered.length})
                </CardTitle>
                <div className="flex flex-wrap items-center gap-1.5">
                    {FILTERS.map((f) => (
                        <AppButton
                            key={f.key}
                            type="button"
                            size="sm"
                            variant={
                                statusFilter === f.key ? 'default' : 'outline'
                            }
                            onClick={() => setStatusFilter(f.key)}
                        >
                            {f.label}
                        </AppButton>
                    ))}
                </div>
            </CardHeader>
            <CardContent className="p-0">
                <div className="overflow-x-auto">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Task / Command</TableHead>
                                <TableHead>Schedule</TableHead>
                                <TableHead>Next Due</TableHead>
                                <TableHead>Last Run</TableHead>
                                <TableHead>Duration</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">
                                    Action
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
                                        No tasks match this filter.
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
                                            {statusBadge(task.last_run?.status)}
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
                                                        ? 'Running...'
                                                        : 'Run Now'}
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
