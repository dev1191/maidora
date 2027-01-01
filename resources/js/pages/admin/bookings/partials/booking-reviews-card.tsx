import { MessageSquare, Star } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { useTranslation } from 'react-i18next';
import {
    type BookingDetail,
    type BookingReviewDetail,
    humanizeLabel,
} from './booking-types';

function StarRating({ rating }: { rating: number }) {
    return (
        <div
            className="inline-flex items-center gap-0.5"
            aria-label={`${rating} out of 5 stars`}
        >
            {Array.from({ length: 5 }).map((_, idx) => (
                <Star
                    key={idx}
                    className={`size-4 ${
                        idx < rating
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-muted-foreground/30'
                    }`}
                />
            ))}
            <span className="ml-1.5 text-sm font-semibold text-foreground tabular-nums">
                {rating.toFixed(1)}
            </span>
        </div>
    );
}

function ReviewBlock({
    title,
    subtitle,
    review,
    showPublished = false,
}: {
    title: string;
    subtitle: string;
    review: BookingReviewDetail | null;
    showPublished?: boolean;
}) {
    const { t } = useTranslation('admin');
    return (
        <div className="space-y-2.5 rounded-lg border border-border bg-muted/20 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                    <p className="text-sm font-semibold text-foreground">
                        {title}
                    </p>
                    <p className="text-xs text-muted-foreground">{subtitle}</p>
                </div>
                {review && (
                    <div className="flex items-center gap-2">
                        {showPublished && (
                            <Badge
                                variant={
                                    review.is_published
                                        ? 'secondary'
                                        : 'outline'
                                }
                                className="text-[10px]"
                            >
                                {review.is_published
                                    ? t('bookings.reviews.published')
                                    : t('bookings.reviews.hidden')}
                            </Badge>
                        )}
                        <StarRating rating={review.rating} />
                    </div>
                )}
            </div>

            {review ? (
                <div className="space-y-2">
                    {review.comment ? (
                        <p className="text-sm text-foreground">
                            {review.comment}
                        </p>
                    ) : (
                        <p className="text-xs text-muted-foreground italic">
                            {t('bookings.reviews.no_comment')}
                        </p>
                    )}

                    {review.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                            {review.tags.map((tag) => (
                                <Badge
                                    key={tag}
                                    variant="outline"
                                    className="text-[11px] font-normal"
                                >
                                    {humanizeLabel(tag)}
                                </Badge>
                            ))}
                        </div>
                    )}

                    {review.created_at && (
                        <p className="text-[11px] text-muted-foreground tabular-nums">
                            {t('bookings.reviews.submitted')}{' '}
                            {review.created_at}
                        </p>
                    )}
                </div>
            ) : (
                <p className="text-xs text-muted-foreground italic">
                    {t('bookings.reviews.no_review')}
                </p>
            )}
        </div>
    );
}

export function BookingReviewsCard({ booking }: { booking: BookingDetail }) {
    const { t } = useTranslation('admin');
    return (
        <Card>
            <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base">
                    <MessageSquare className="size-4 text-muted-foreground" />
                    {t('bookings.reviews.title')}
                </CardTitle>
                <CardDescription>
                    {t('bookings.reviews.subtitle')}
                </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-2">
                <ReviewBlock
                    title={t('bookings.reviews.customer_review')}
                    subtitle={t('bookings.reviews.customer_review_subtitle')}
                    review={booking.customer_review}
                    showPublished
                />
                <ReviewBlock
                    title={t('bookings.reviews.worker_review')}
                    subtitle={t('bookings.reviews.worker_review_subtitle')}
                    review={booking.worker_review}
                />
            </CardContent>
        </Card>
    );
}
