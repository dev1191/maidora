import { Link } from '@inertiajs/react';
import { Heart, MessageSquare, Star } from 'lucide-react';
import { useState } from 'react';
import { StatusBadge } from '@/components/admin/status-badge';
import { AppAvatar } from '@/components/app-avatar';
import { AppButton } from '@/components/app-button';
import { AppDrawer } from '@/components/app-drawer';
import { Badge } from '@/components/ui/badge';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import type { FavoriteWorkerItem } from './customer-types';

function StarRow({ rating }: { rating: number }) {
    return (
        <div
            className="inline-flex items-center gap-0.5"
            aria-label={`${rating} out of 5 stars`}
        >
            {Array.from({ length: 5 }).map((_, idx) => (
                <Star
                    key={idx}
                    className={`size-3.5 ${
                        idx < rating
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-muted-foreground/30'
                    }`}
                />
            ))}
            <span className="ml-1 text-xs font-semibold tabular-nums">
                {rating.toFixed(1)}
            </span>
        </div>
    );
}

export function CustomerFavoritesCard({
    workers,
}: {
    workers: FavoriteWorkerItem[];
}) {
    const [selectedWorker, setSelectedWorker] =
        useState<FavoriteWorkerItem | null>(null);

    return (
        <>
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
                                            src={worker.avatar}
                                            name={worker.display_name}
                                            size="sm"
                                        />
                                        <div className="min-w-0">
                                            <p className="truncate text-sm font-medium text-foreground">
                                                {worker.display_name}
                                            </p>
                                            <p className="flex items-center gap-1.5 text-xs text-muted-foreground tabular-nums">
                                                <span>
                                                    {worker.worker_code}
                                                </span>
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
                                    <div className="flex shrink-0 items-center gap-2">
                                        {worker.status && (
                                            <StatusBadge
                                                status={worker.status}
                                            />
                                        )}
                                        <AppButton
                                            type="button"
                                            size="sm"
                                            variant="outline"
                                            onClick={() =>
                                                setSelectedWorker(worker)
                                            }
                                        >
                                            <MessageSquare className="mr-1.5 size-3.5" />
                                            Reviews ({worker.reviews.length})
                                        </AppButton>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </CardContent>
            </Card>

            <AppDrawer
                open={selectedWorker !== null}
                onOpenChange={(open) => {
                    if (!open) {
                        setSelectedWorker(null);
                    }
                }}
                title={
                    selectedWorker
                        ? `Reviews · ${selectedWorker.display_name}`
                        : 'Reviews'
                }
                description="Ratings and reviews submitted by this customer for this worker."
            >
                {selectedWorker && (
                    <div className="space-y-4">
                        <div className="flex items-center gap-3 rounded-lg border border-border bg-muted/30 p-3">
                            <AppAvatar
                                src={selectedWorker.avatar}
                                name={selectedWorker.display_name}
                                size="md"
                            />
                            <div className="min-w-0">
                                <p className="truncate text-sm font-semibold text-foreground">
                                    {selectedWorker.display_name}
                                </p>
                                <p className="text-xs text-muted-foreground tabular-nums">
                                    {selectedWorker.worker_code} · Avg{' '}
                                    {selectedWorker.rating_average.toFixed(1)} ★
                                </p>
                            </div>
                        </div>

                        {selectedWorker.reviews.length === 0 ? (
                            <p className="rounded-lg border border-dashed border-border p-4 text-center text-xs text-muted-foreground">
                                No reviews submitted for this worker yet.
                            </p>
                        ) : (
                            <div className="space-y-3">
                                {selectedWorker.reviews.map((review) => (
                                    <div
                                        key={review.id}
                                        className="space-y-2 rounded-lg border border-border p-3.5"
                                    >
                                        <div className="flex items-center justify-between gap-2">
                                            <StarRow rating={review.rating} />
                                            {review.booking_number && (
                                                <Badge
                                                    variant="outline"
                                                    className="font-mono text-[10px]"
                                                >
                                                    #{review.booking_number}
                                                </Badge>
                                            )}
                                        </div>
                                        {review.comment ? (
                                            <p className="text-sm text-foreground">
                                                {review.comment}
                                            </p>
                                        ) : (
                                            <p className="text-xs text-muted-foreground italic">
                                                No written comment.
                                            </p>
                                        )}
                                        {review.tags.length > 0 && (
                                            <div className="flex flex-wrap gap-1.5">
                                                {review.tags.map((tag) => (
                                                    <Badge
                                                        key={tag}
                                                        variant="secondary"
                                                        className="text-[10px] font-normal"
                                                    >
                                                        {tag.replaceAll(
                                                            '_',
                                                            ' ',
                                                        )}
                                                    </Badge>
                                                ))}
                                            </div>
                                        )}
                                        {review.created_at && (
                                            <p className="text-[11px] text-muted-foreground tabular-nums">
                                                {review.created_at}
                                            </p>
                                        )}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </AppDrawer>
        </>
    );
}
