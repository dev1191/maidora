import { Star } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import type { CustomerReviewItem } from './customer-types';

export function CustomerRatingsCard({
    reviews,
    ratingAverage,
    ratingCount,
}: {
    reviews: CustomerReviewItem[];
    ratingAverage: number;
    ratingCount: number;
}) {
    return (
        <section className="case-card" aria-labelledby="ratings-title">
            <div className="case-card-head">
                <div className="case-card-heading">
                    <h2 className="case-card-title" id="ratings-title">
                        Customer Ratings
                    </h2>
                </div>
                {ratingCount > 0 && (
                    <div className="flex items-center gap-1.5 text-sm font-medium text-foreground tabular-nums">
                        <Star className="size-4 fill-primary text-primary" />
                        <span>{ratingAverage.toFixed(1)}</span>
                        <span className="text-xs font-normal text-muted-foreground">
                            ({ratingCount})
                        </span>
                    </div>
                )}
            </div>

            {reviews.length === 0 ? (
                <p className="case-empty">No ratings yet.</p>
            ) : (
                <div className="case-list">
                    {reviews.map((review) => (
                        <div key={review.id} className="case-row">
                            <div className="case-row-body">
                                <div className="case-row-title">
                                    <span>{review.worker_name}</span>
                                    {review.booking_number && (
                                        <Badge variant="outline">
                                            {review.booking_number}
                                        </Badge>
                                    )}
                                </div>
                                {review.comment && (
                                    <p className="case-row-reason">
                                        {review.comment}
                                    </p>
                                )}
                                <p className="case-row-meta">
                                    <span>{review.created_at ?? '—'}</span>
                                </p>
                                {review.tags.length > 0 && (
                                    <div className="mt-1 flex flex-wrap gap-1.5">
                                        {review.tags.map((tag) => (
                                            <Badge
                                                key={tag}
                                                variant="secondary"
                                            >
                                                {tag.replaceAll('_', ' ')}
                                            </Badge>
                                        ))}
                                    </div>
                                )}
                            </div>
                            <div className="case-row-actions">
                                <span className="inline-flex items-center gap-1 text-sm font-medium text-foreground tabular-nums">
                                    <Star className="size-3.5 fill-primary text-primary" />
                                    {review.rating}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </section>
    );
}
