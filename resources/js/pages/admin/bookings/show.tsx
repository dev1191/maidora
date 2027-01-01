import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, Clock, Download, MapPin, Wallet } from 'lucide-react';
import { StatusBadge } from '@/components/admin/status-badge';
import { AppButton } from '@/components/app-button';
import { Badge } from '@/components/ui/badge';
import { useTranslation } from 'react-i18next';
import { index, invoice } from '@/routes/admin/bookings';
import { BookingPricingCard } from './partials/booking-pricing-card';
import { BookingReviewsCard } from './partials/booking-reviews-card';
import { BookingSidebarCards } from './partials/booking-sidebar-cards';
import { BookingTimelineCard } from './partials/booking-timeline-card';
import {
    type BookingDetail,
    formatBookingMoney,
    humanizeLabel,
} from './partials/booking-types';

export default function BookingShow({ booking }: { booking: BookingDetail }) {
    const { t } = useTranslation('admin');
    return (
        <>
            <Head
                title={t('bookings.show.title', {
                    number: booking.booking_number,
                })}
            />

            <div className="max-w-8xl mx-auto flex w-full flex-1 flex-col gap-6 p-4 md:p-6">
                <header className="flex flex-col gap-4 border-b border-border pb-5">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                        <div className="space-y-2">
                            <Link
                                href={index()}
                                className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                            >
                                <ArrowLeft className="h-3.5 w-3.5" />
                                {t('bookings.show.back_to_bookings')}
                            </Link>
                            <div className="flex flex-wrap items-center gap-2.5">
                                <h1 className="text-2xl font-semibold tracking-tight text-foreground">
                                    #{booking.booking_number}
                                </h1>
                                <StatusBadge status={booking.status} />
                                <StatusBadge status={booking.payment_status} />
                                <Badge variant="outline">
                                    {humanizeLabel(booking.booking_type)}
                                </Badge>
                            </div>
                            <p className="text-xs text-muted-foreground tabular-nums">
                                {t('bookings.show.created', {
                                    time: booking.created_at ?? '—',
                                })}
                            </p>
                        </div>

                        <div className="flex items-center gap-2">
                            <AppButton asChild size="sm" variant="outline">
                                <a href={invoice.url(booking.id)}>
                                    <Download className="mr-1.5 h-3.5 w-3.5" />
                                    {t('bookings.show.invoice')}
                                </a>
                            </AppButton>
                        </div>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-3">
                        <div className="flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                                <Wallet className="h-4 w-4" />
                            </div>
                            <div>
                                <p className="text-xs text-muted-foreground">
                                    {t('bookings.show.total_amount')}
                                </p>
                                <p className="text-lg font-semibold text-foreground tabular-nums">
                                    {formatBookingMoney(
                                        booking.currency,
                                        booking.total_amount,
                                    )}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                                <Clock className="h-4 w-4" />
                            </div>
                            <div>
                                <p className="text-xs text-muted-foreground">
                                    {t('bookings.show.duration')}
                                </p>
                                <p className="text-lg font-semibold text-foreground tabular-nums">
                                    {booking.duration_minutes} min
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                                <MapPin className="h-4 w-4" />
                            </div>
                            <div className="min-w-0">
                                <p className="text-xs text-muted-foreground">
                                    {t('bookings.show.service_zone')}
                                </p>
                                <p className="truncate text-lg font-semibold text-foreground">
                                    {booking.zone.name ?? '—'}
                                </p>
                            </div>
                        </div>
                    </div>
                </header>

                <div className="grid items-start gap-6 lg:grid-cols-12">
                    <div className="space-y-6 lg:col-span-8">
                        <BookingPricingCard booking={booking} />
                        <BookingReviewsCard booking={booking} />
                        <BookingTimelineCard booking={booking} />
                    </div>

                    <div className="lg:col-span-4">
                        <BookingSidebarCards booking={booking} />
                    </div>
                </div>
            </div>
        </>
    );
}
