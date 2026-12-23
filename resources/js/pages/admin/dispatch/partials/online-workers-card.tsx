import { useMemo, useState } from 'react';
import { StatusBadge } from '@/components/admin/status-badge';
import { AppInput } from '@/components/app-input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { OnlineWorker } from './types';

type Props = {
    workers: OnlineWorker[];
};

export function OnlineWorkersCard({ workers }: Props) {
    const [search, setSearch] = useState('');

    const filtered = useMemo(() => {
        const q = search.trim().toLowerCase();
        if (!q) {
            return workers;
        }

        return workers.filter(
            (worker) =>
                worker.display_name.toLowerCase().includes(q) ||
                worker.worker_code.toLowerCase().includes(q) ||
                (worker.phone ?? '').toLowerCase().includes(q) ||
                (worker.home_zone_name ?? '').toLowerCase().includes(q),
        );
    }, [workers, search]);

    return (
        <Card>
            <CardHeader className="space-y-3">
                <CardTitle>Online Workers ({filtered.length})</CardTitle>
                <AppInput
                    placeholder="Search worker name, code, or zone..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </CardHeader>
            <CardContent className="max-h-[420px] space-y-3 overflow-y-auto">
                {filtered.length === 0 ? (
                    <p className="text-sm text-muted-foreground">
                        {workers.length === 0
                            ? 'No online workers right now.'
                            : 'No workers match your search.'}
                    </p>
                ) : (
                    filtered.map((worker) => (
                        <div
                            key={worker.id}
                            className="flex items-center justify-between gap-3 rounded-lg border border-border p-3 [content-visibility:auto]"
                        >
                            <div className="flex min-w-0 items-center gap-3">
                                <Avatar className="h-9 w-9 shrink-0">
                                    <AvatarImage
                                        src={worker.avatar_url ?? undefined}
                                        alt={worker.display_name}
                                    />
                                    <AvatarFallback>
                                        {worker.display_name
                                            .slice(0, 2)
                                            .toUpperCase()}
                                    </AvatarFallback>
                                </Avatar>
                                <div className="min-w-0">
                                    <p className="truncate text-sm font-medium text-foreground">
                                        {worker.display_name} (
                                        {worker.worker_code})
                                    </p>
                                    <p className="truncate text-xs text-muted-foreground tabular-nums">
                                        {worker.phone
                                            ? `${worker.phone}, `
                                            : ''}
                                        {worker.home_zone_name ??
                                            'No home zone'}
                                        {', Rating '}
                                        {worker.rating_average.toFixed(1)}
                                    </p>
                                </div>
                            </div>
                            <StatusBadge status={worker.availability_status} />
                        </div>
                    ))
                )}
            </CardContent>
        </Card>
    );
}
