import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { StatusBadge } from '@/components/admin/status-badge';
import { AppInput } from '@/components/app-input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import type { OnlineWorker } from './types';

type Props = {
    workers: OnlineWorker[];
    loading?: boolean;
};

export function OnlineWorkersCard({ workers, loading = false }: Props) {
    const { t } = useTranslation('admin');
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
                <CardTitle>
                    {t('dispatch.workers_card.title', {
                        count: filtered.length,
                    })}
                </CardTitle>
                <AppInput
                    placeholder={t('dispatch.workers_card.search_placeholder')}
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </CardHeader>
            <CardContent className="max-h-[420px] space-y-3 overflow-y-auto">
                {loading ? (
                    Array.from({ length: 5 }).map((_, i) => (
                        <div
                            key={`skeleton-${i}`}
                            className="flex items-center justify-between gap-3 rounded-lg border border-border p-3"
                        >
                            <div className="flex min-w-0 flex-1 items-center gap-3">
                                <Skeleton className="h-9 w-9 shrink-0 rounded-full" />
                                <div className="min-w-0 flex-1 space-y-1.5">
                                    <Skeleton className="h-3.5 w-36" />
                                    <Skeleton className="h-3 w-48" />
                                </div>
                            </div>
                            <Skeleton className="h-5 w-16 rounded-full" />
                        </div>
                    ))
                ) : filtered.length === 0 ? (
                    <p className="text-sm text-muted-foreground">
                        {workers.length === 0
                            ? t('dispatch.workers_card.no_workers')
                            : t('dispatch.workers_card.no_match')}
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
                                            t(
                                                'dispatch.workers_card.no_home_zone',
                                            )}
                                        {', '}
                                        {t('dispatch.workers_card.rating', {
                                            rating: worker.rating_average.toFixed(
                                                1,
                                            ),
                                        })}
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
