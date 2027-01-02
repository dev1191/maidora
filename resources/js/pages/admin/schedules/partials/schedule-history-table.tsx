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

function statusBadge(status: RunRecord['status']) {
    if (status === 'finished') {
        return <Badge variant="success">Passed</Badge>;
    }
    if (status === 'failed') {
        return <Badge variant="destructive">Failed</Badge>;
    }
    return <Badge variant="secondary">Running</Badge>;
}

export function ScheduleHistoryTable({ runs }: { runs: RunRecord[] }) {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="text-base">
                    Recent Run History (Last 30)
                </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
                <div className="overflow-x-auto">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Task</TableHead>
                                <TableHead>Source</TableHead>
                                <TableHead>Started At</TableHead>
                                <TableHead>Duration</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Output / Error</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {runs.length === 0 ? (
                                <TableRow>
                                    <TableCell
                                        colSpan={6}
                                        className="h-20 text-center text-muted-foreground"
                                    >
                                        No runs recorded yet. Runs appear here
                                        automatically once the scheduler
                                        executes or you click Run Now.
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
                                            {statusBadge(run.status)}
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
