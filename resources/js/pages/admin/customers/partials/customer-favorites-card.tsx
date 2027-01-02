import { Link } from '@inertiajs/react';
import { Heart, Star } from 'lucide-react';
import { StatusBadge } from '@/components/admin/status-badge';
import { AppAvatar } from '@/components/app-avatar';
import { Badge } from '@/components/ui/badge';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import type { FavoriteWorkerItem } from './customer-types';

export function CustomerFavoritesCard({
    workers,
}: {
    workers: FavoriteWorkerItem[];
}) {
    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-2 pb-3">
                <div className="space-y-1">
                    <CardTitle className="flex items-center gap-2 text-base">
                        <Heart className="size-4 text-rose-500" />
                        Favorite Workers
                    </CardTitle>
                    <CardDescription>
                        Preferred professionals saved by this customer.
                    </CardDescription>
                </div>
                <Badge variant="secondary" className="text-xs tabular-nums">
                    {workers.length}
                </Badge>
            </CardHeader>
            <CardContent>
                {workers.length === 0 ? (
                    <p className="rounded-lg border border-dashed border-border p-4 text-center text-xs text-muted-foreground">
                        No favorite workers saved yet.
                    </p>
                ) : (
                    <div className="divide-y divide-border">
                        {workers.map((worker) => (
                            <div
                                key={worker.id}
                                className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0"
                            >
                                <Link
                                    href={`/admin/workers/${worker.id}`}
                                    className="flex min-w-0 items-center gap-3 hover:underline"
                                >
                                    <AppAvatar
                                        name={worker.display_name}
                                        size="sm"
                                    />
                                    <div className="min-w-0">
                                        <p className="truncate text-sm font-medium text-foreground">
                                            {worker.display_name}
                                        </p>
                                        <p className="flex items-center gap-1.5 text-xs text-muted-foreground tabular-nums">
                                            <span>{worker.worker_code}</span>
                                            <span>·</span>
                                            <span className="inline-flex items-center gap-0.5">
                                                <Star className="size-3 fill-amber-400 text-amber-400" />
                                                {worker.rating_average.toFixed(
                                                    1,
                                                )}
                                            </span>
                                        </p>
                                    </div>
                                </Link>
                                {worker.status && (
                                    <StatusBadge status={worker.status} />
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
