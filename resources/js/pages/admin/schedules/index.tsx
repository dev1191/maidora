import { Head, router } from '@inertiajs/react';
import { RefreshCw } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import i18n from '@/i18n';
import { AppButton } from '@/components/app-button';
import type { PaginatedResponse } from '@/components/tables/data-table-pagination';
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
    recentRuns: PaginatedResponse<RunRecord>;
    stats: ScheduleStats;
};

export default function AdminSchedulesIndex({
    timezone,
    tasks,
    recentRuns,
    stats,
}: Props) {
    const { t } = useTranslation('admin');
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
            <Head title={t('schedules.title')} />

            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <header className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
                    <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2.5">
                            <h1 className="text-2xl font-semibold tracking-tight text-foreground">
                                {t('schedules.title')}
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
                                {autoRefresh
                                    ? t('schedules.live')
                                    : t('schedules.paused')}
                            </Badge>
                            <Badge variant="outline" className="text-xs">
                                {timezone}
                            </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                            {t('schedules.subtitle')}
                        </p>
                    </div>

                    <div className="flex items-center gap-2">
                        <AppButton
                            type="button"
                            size="sm"
                            variant={autoRefresh ? 'default' : 'outline'}
                            onClick={() => setAutoRefresh((v) => !v)}
                        >
                            {autoRefresh
                                ? t('schedules.pause_live')
                                : t('schedules.resume_live')}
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
                            {t('schedules.refresh')}
                        </AppButton>
                    </div>
                </header>

                <ScheduleStatsCards stats={stats} />

                <Tabs defaultValue="tasks" className="w-full space-y-4">
                    <TabsList>
                        <TabsTrigger value="tasks">
                            {t('schedules.tabs.tasks', {
                                count: tasks.length,
                            })}
                        </TabsTrigger>
                        <TabsTrigger value="history">
                            {t('schedules.tabs.history', {
                                count: recentRuns.total,
                            })}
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
        { title: i18n.t('schedules.title', { ns: 'admin' }) },
    ],
};
