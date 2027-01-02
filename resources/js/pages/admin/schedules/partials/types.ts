export type RunRecord = {
    id: number;
    task_name?: string;
    expression?: string | null;
    status: 'running' | 'finished' | 'failed';
    triggered_by: 'schedule' | 'admin';
    started_at: string | null;
    finished_at: string | null;
    duration_ms: number | null;
    output: string | null;
    error: string | null;
};

export type ScheduledTask = {
    name: string;
    command: string | null;
    expression: string;
    next_due_at: string | null;
    can_run: boolean;
    last_run: RunRecord | null;
};

export type ScheduleStats = {
    total: number;
    finished: number;
    failed: number;
    running: number;
};

export function formatDuration(ms: number | null | undefined): string {
    if (ms === null || ms === undefined) {
        return '—';
    }
    if (ms < 1000) {
        return `${ms} ms`;
    }
    return `${(ms / 1000).toFixed(2)} s`;
}

export function describeCron(expression: string): string {
    switch (expression.trim()) {
        case '* * * * *':
            return 'Every minute';
        case '*/5 * * * *':
            return 'Every 5 minutes';
        case '*/10 * * * *':
            return 'Every 10 minutes';
        case '*/15 * * * *':
            return 'Every 15 minutes';
        case '0 * * * *':
            return 'Every hour';
        case '0 1 * * *':
            return 'Daily at 01:00';
        case '30 1 * * *':
            return 'Daily at 01:30';
        case '0 2 * * *':
            return 'Daily at 02:00';
        case '0 3 * * *':
            return 'Daily at 03:00';
        case '0 3 1 * *':
            return 'Monthly on 1st at 03:00';
        default:
            return expression;
    }
}
