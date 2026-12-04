import { StatusBadge } from '@/components/admin/status-badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { OnlineWorker } from './types';

type Props = {
    workers: OnlineWorker[];
};

export function OnlineWorkersCard({ workers }: Props) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Online Workers ({workers.length})</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
                {workers.length === 0 ? (
                    <p className="text-sm text-muted-foreground">
                        No online workers right now.
                    </p>
                ) : (
                    workers.map((worker) => (
                        <div
                            key={worker.id}
                            className="flex items-center justify-between gap-3 rounded-lg border border-border p-3"
                        >
                            <div>
                                <p className="text-sm font-medium text-foreground">
                                    {worker.display_name} ({worker.worker_code})
                                </p>
                                <p className="text-xs text-muted-foreground tabular-nums">
                                    {worker.home_zone_name ?? 'No home zone'} — Rating{' '}
                                    {worker.rating_average.toFixed(1)}
                                </p>
                            </div>
                            <StatusBadge status={worker.availability_status} />
                        </div>
                    ))
                )}
            </CardContent>
        </Card>
    );
}
