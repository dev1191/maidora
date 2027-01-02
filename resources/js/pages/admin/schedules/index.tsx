import { Head, router } from '@inertiajs/react';
import { RefreshCw } from 'lucide-react';
import { useEffect, useState } from 'react';
import { AppButton } from '@/components/app-button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { dashboard } from '@/routes/admin';
import { ScheduleHistoryTable } from './partials/schedule-history-table';
import { ScheduleStatsCards } from './partials/schedule-stats';
import { ScheduleTasksTable } from './partials/schedule-tasks-table';
import type {
    RunRecord,
    ScheduledTask,
    ScheduleStats,
} from './partials/types';

type Props = {
    timezone: string;
    tasks: ScheduledTask[];
    recentRuns: RunRecord[];
    stats: ScheduleStats;
};

export default function AdminSchedulesIndex({
    timezone,
    tasks,
    recentRuns,
    stats,
}: Props) {
    const [refreshing, setRefreshing] = useState(false);
    const [runningCommand, setRunningCommand] = useState<string | null>(null);
    const [autoRefresh, setAutoRefresh] = useState(true);

    function reload() {
        setRefreshing(true);
        router.reload({
            only: ['tasks', 'recentRuns', 'stats', 'timezone'],
            onFinish: () => setRefreshing(false),
        });
    }

    function runNow(command: string) {
        setRunningCommand(command);
        router.post(
            '/admin/schedules/run',
            { command },
            {
                preserveScroll: true,
                onFinish: () => setRunningCommand(null),
            },
        );
    }

    useEffect(() => {
        if (!autoRefresh) {
            return;
        }
        const timer = window.setInterval(reload, 30000);
        return () => window.clearInterval(timer);
    }, [autoRefresh]);

    return (
        <>
            <Head title="Scheduled Tasks" />

            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <header className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
                    <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2.5">
                            <h1 className="text-2xl font-semibold tracking-tight text-foreground">
                                Scheduled Tasks
                            </h1>
                            <Badge
                                variant={autoRefresh ? 'success' : 'secondary'}
                                className="gap-1.5 text-xs"
                            >
                                <span
                                    aria-hidden="true"
                                    className={`size-1.5 rounded-full ${
                                        autoRefresh
                                            ? 'bg-emerald-500 motion-safe:animate-pulse motion-reduce:animate-none'
                                            : 'bg-muted-foreground'
                                    }`}
                                />
                                {autoRefresh ? 'Live (30s)' : 'Paused'}
                            </Badge>
                            <Badge variant="outline" className="text-xs">
                                {timezone}
                            </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                            Monitor Laravel scheduler tasks, next run times, and
                            execution history.
                        </p>
                    </div>

                    <div className="flex items-center gap-2">
                        <AppButton
                            type="button"
                            size="sm"
                            variant={autoRefresh ? 'default' : 'outline'}
                            onClick={() => setAutoRefresh((v) => !v)}
                        >
                            {autoRefresh ? 'Pause Live' : 'Resume Live'}
                        </AppButton>
                        <AppButton
                            type="button"
                            size="sm"
                            variant="outline"
                            disabled={refreshing}
                            onClick={reload}
                        >
                            <RefreshCw
                                className={`mr-1.5 h-3.5 w-3.5 ${refreshing ? 'animate-spin' : ''}`}
                            />
                            Refresh
                        </AppButton>
                    </div>
                </header>

                <ScheduleStatsCards stats={stats} />

                <Tabs defaultValue="tasks" className="w-full space-y-4">
                    <TabsList>
                        <TabsTrigger value="tasks">
                            Tasks ({tasks.length})
                        </TabsTrigger>
                        <TabsTrigger value="history">
                            Run History ({recentRuns.length})
                        </TabsTrigger>
                    </TabsList>

                    <TabsContent value="tasks" className="mt-0">
                        <ScheduleTasksTable
                            tasks={tasks}
                            runningCommand={runningCommand}
                            onRunNow={runNow}
                        />
                    </TabsContent>

                    <TabsContent value="history" className="mt-0">
                        <ScheduleHistoryTable runs={recentRuns} />
                    </TabsContent>
                </Tabs>
            </div>
        </>
    );
}

AdminSchedulesIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Scheduled Tasks' },
    ],
};
