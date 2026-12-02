import { Head, router } from '@inertiajs/react';
import { useState } from 'react';
import {
    DataTablePagination,
    type PaginatedResponse,
} from '@/components/tables/data-table-pagination';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { dashboard } from '@/routes/admin';
import { index } from '@/routes/admin/audit-logs';

type LogEntry = {
    id: number;
    log_name: string | null;
    event: string | null;
    description: string;
    causer_name: string;
    subject_type: string | null;
    subject_id: number | null;
    properties: Record<string, unknown>;
    attribute_changes: Record<string, unknown>;
    created_at: string | null;
};

export default function AuditLogsIndex({
    logs,
    logNames,
    filters,
}: {
    logs: PaginatedResponse<LogEntry>;
    logNames: string[];
    filters: { log_name: string; search: string };
}) {
    const [search, setSearch] = useState(filters.search);
    const [logName, setLogName] = useState(filters.log_name);

    function applyFilters(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        router.get(
            index().url,
            { search, log_name: logName },
            { preserveState: true, replace: true },
        );
    }

    return (
        <>
            <Head title="Audit Logs" />

            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">
                        Audit Logs
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Trace sensitive administrative actions, approvals, and
                        configuration changes.
                    </p>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Activity Trail</CardTitle>
                        <form
                            onSubmit={applyFilters}
                            className="mt-2 flex flex-wrap gap-2"
                        >
                            <Input
                                placeholder="Search descriptions..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="max-w-xs"
                            />
                            <select
                                value={logName}
                                onChange={(e) => setLogName(e.target.value)}
                                className="h-9 rounded-md border border-input bg-transparent px-3 text-sm"
                            >
                                <option value="">All streams</option>
                                {logNames.map((name) => (
                                    <option key={name} value={name}>
                                        {name}
                                    </option>
                                ))}
                            </select>
                            <Button type="submit" size="sm" variant="secondary">
                                Filter
                            </Button>
                        </form>
                    </CardHeader>
                    <CardContent className="divide-y">
                        {logs.data.length === 0 ? (
                            <p className="text-sm text-muted-foreground">
                                No activity records match your filter.
                            </p>
                        ) : (
                            logs.data.map((log) => (
                                <div
                                    key={log.id}
                                    className="space-y-1.5 py-3 text-sm"
                                >
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <div className="flex items-center gap-2">
                                            {log.log_name && (
                                                <Badge variant="outline">
                                                    {log.log_name}
                                                </Badge>
                                            )}
                                            <span className="font-medium">
                                                {log.description}
                                            </span>
                                        </div>
                                        <span className="text-xs text-muted-foreground">
                                            {log.created_at}
                                        </span>
                                    </div>
                                    <p className="text-xs text-muted-foreground">
                                        Actor: {log.causer_name}
                                        {log.subject_type
                                            ? ` · Target: ${log.subject_type}#${log.subject_id}`
                                            : ''}
                                    </p>
                                </div>
                            ))
                        )}
                        <DataTablePagination paginated={logs} />
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

AuditLogsIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Audit Logs', href: index() },
    ],
};
