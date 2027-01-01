import { useForm } from '@inertiajs/react';
import {
    AlertTriangle,
    Calendar,
    MapPin,
    Phone,
    Star,
    User,
    UserCheck,
} from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { StatusBadge } from '@/components/admin/status-badge';
import { AppAlertDialog } from '@/components/app-alert-dialog';
import { AppAvatar } from '@/components/app-avatar';
import { AppButton } from '@/components/app-button';
import { AppInput } from '@/components/app-input';
import { AppSelect } from '@/components/app-select';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cancel } from '@/routes/admin/bookings';
import {
    type BookingDetail,
    CANCELLATION_REASON_OPTIONS,
    humanizeLabel,
    isBookingCancellable,
} from './booking-types';

export function BookingSidebarCards({ booking }: { booking: BookingDetail }) {
    const { t } = useTranslation('admin');
    const [confirmOpen, setConfirmOpen] = useState(false);
    const cancelForm = useForm({
        reason_code: 'ops_cancelled',
        note: '',
    });

    const cancellable = isBookingCancellable(booking.status);
    const assignment = booking.active_assignment;
    const worker = assignment?.worker;

    function handleConfirmedCancel() {
        cancelForm.post(cancel.url(booking.id), {
            preserveScroll: true,
            onFinish: () => setConfirmOpen(false),
        });
    }

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader className="pb-3">
                    <CardTitle className="flex items-center gap-2 text-base">
                        <User className="h-4 w-4 text-muted-foreground" />
                        {t('bookings.sidebar.customer_location')}
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
                    <div className="flex items-center gap-3">
                        <AppAvatar
                            src={booking.customer.avatar}
                            name={booking.customer.name}
                            className="size-9 shrink-0"
                        />
                        <div className="min-w-0">
                            <p className="truncate font-medium text-foreground">
                                {booking.customer.name}
                            </p>
                            {booking.customer.phone && (
                                <p className="flex items-center gap-1 text-xs text-muted-foreground tabular-nums">
                                    <Phone className="h-3 w-3" />
                                    {booking.customer.phone}
                                </p>
                            )}
                        </div>
                    </div>

                    <div className="space-y-1.5 border-t border-border pt-3">
                        <div className="flex items-start gap-2">
                            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                            <div className="min-w-0 space-y-1">
                                <div className="flex flex-wrap items-center gap-1.5">
                                    <p className="font-medium text-foreground">
                                        {booking.address_snapshot.label ??
                                            booking.zone.name ??
                                            t(
                                                'bookings.sidebar.service_address',
                                            )}
                                    </p>
                                    {booking.zone.code && (
                                        <Badge
                                            variant="secondary"
                                            className="px-1.5 py-0 text-[10px] font-medium"
                                        >
                                            {booking.zone.code}
                                        </Badge>
                                    )}
                                </div>
                                <p className="text-xs text-muted-foreground">
                                    {booking.address_snapshot.address_text ??
                                        '—'}
                                </p>
                                {booking.address_snapshot.instructions && (
                                    <p className="rounded-md bg-muted/50 px-2.5 py-1.5 text-xs text-muted-foreground">
                                        {booking.address_snapshot.instructions}
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>

                    {booking.scheduled_start_at && (
                        <div className="flex items-start gap-2 border-t border-border pt-3 text-xs text-muted-foreground">
                            <Calendar className="mt-0.5 h-4 w-4 shrink-0" />
                            <div className="space-y-0.5 tabular-nums">
                                <p className="font-medium text-foreground">
                                    {t('bookings.sidebar.scheduled_window')}
                                </p>
                                <p>
                                    {booking.scheduled_start_at}
                                    {booking.scheduled_end_at
                                        ? ` → ${booking.scheduled_end_at}`
                                        : ''}
                                </p>
                                {booking.zone.timezone && (
                                    <p className="text-[11px]">
                                        {booking.zone.timezone}
                                    </p>
                                )}
                            </div>
                        </div>
                    )}
                </CardContent>
            </Card>

            <Card>
                <CardHeader className="pb-3">
                    <CardTitle className="flex items-center gap-2 text-base">
                        <UserCheck className="h-4 w-4 text-muted-foreground" />
                        {t('bookings.sidebar.assigned_worker')}
                    </CardTitle>
                </CardHeader>
                <CardContent className="text-sm">
                    {worker && assignment ? (
                        <div className="space-y-3">
                            <div className="flex items-center gap-3">
                                <AppAvatar
                                    src={worker.avatar}
                                    name={worker.display_name}
                                    className="size-9 shrink-0"
                                />
                                <div className="min-w-0 flex-1">
                                    <p className="truncate font-medium text-foreground">
                                        {worker.display_name}
                                    </p>
                                    <p className="text-xs text-muted-foreground tabular-nums">
                                        {worker.worker_code} ·{' '}
                                        <span className="inline-flex items-center gap-0.5">
                                            <Star className="inline h-3 w-3 fill-amber-400 text-amber-400" />
                                            {worker.rating_average.toFixed(1)}
                                        </span>
                                    </p>
                                </div>
                                <StatusBadge status={assignment.status} />
                            </div>
                            <div className="flex flex-wrap gap-2 border-t border-border pt-3 text-xs text-muted-foreground">
                                <Badge variant="outline">
                                    {humanizeLabel(assignment.assignment_type)}
                                </Badge>
                                <Badge
                                    variant="outline"
                                    className="tabular-nums"
                                >
                                    {t('bookings.sidebar.round', {
                                        round: assignment.offer_round,
                                    })}
                                </Badge>
                            </div>
                            {assignment.override_reason && (
                                <p className="text-xs text-muted-foreground">
                                    {t('bookings.sidebar.override', {
                                        reason: assignment.override_reason,
                                    })}
                                </p>
                            )}
                        </div>
                    ) : (
                        <p className="rounded-md border border-dashed border-border p-3 text-center text-xs text-muted-foreground">
                            {t('bookings.sidebar.no_worker')}
                        </p>
                    )}
                </CardContent>
            </Card>

            {booking.cancelled_at && (
                <Card className="border-destructive/30">
                    <CardHeader className="pb-2">
                        <CardTitle className="flex items-center gap-2 text-base text-destructive">
                            <AlertTriangle className="h-4 w-4" />
                            {t('bookings.sidebar.cancelled')}
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-1 text-xs text-muted-foreground">
                        <p className="tabular-nums">
                            {t('bookings.sidebar.cancelled_at', {
                                time: booking.cancelled_at,
                            })}
                        </p>
                        {booking.cancellation_reason_code && (
                            <p>
                                {t('bookings.sidebar.reason', {
                                    reason: humanizeLabel(
                                        booking.cancellation_reason_code ?? '',
                                    ),
                                })}
                            </p>
                        )}
                    </CardContent>
                </Card>
            )}

            {cancellable && (
                <Card className="border-destructive/30">
                    <CardHeader className="pb-3">
                        <CardTitle className="flex items-center gap-2 text-base text-destructive">
                            <AlertTriangle className="h-4 w-4" />
                            {t('bookings.sidebar.cancel_booking')}
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        <AppSelect
                            label={t('bookings.sidebar.reason_code')}
                            value={cancelForm.data.reason_code}
                            onValueChange={(value) =>
                                cancelForm.setData('reason_code', value)
                            }
                            options={CANCELLATION_REASON_OPTIONS}
                            placeholder={t(
                                'bookings.sidebar.placeholder_reason',
                            )}
                            error={cancelForm.errors.reason_code}
                            required
                        />
                        <AppInput
                            label={t('bookings.sidebar.note')}
                            value={cancelForm.data.note}
                            onChange={(e) =>
                                cancelForm.setData('note', e.target.value)
                            }
                            error={cancelForm.errors.note}
                        />
                        <AppButton
                            type="button"
                            variant="destructive"
                            size="sm"
                            className="w-full"
                            onClick={() => setConfirmOpen(true)}
                            disabled={
                                cancelForm.processing ||
                                !cancelForm.data.reason_code.trim()
                            }
                        >
                            {t('bookings.sidebar.cancel_booking')}
                        </AppButton>

                        <AppAlertDialog
                            open={confirmOpen}
                            onOpenChange={setConfirmOpen}
                            title={t('bookings.sidebar.dialog_title', {
                                number: booking.booking_number,
                            })}
                            description={t(
                                'bookings.sidebar.dialog_description',
                            )}
                            confirmText={t('bookings.sidebar.dialog_confirm')}
                            confirmVariant="destructive"
                            loading={cancelForm.processing}
                            onConfirm={handleConfirmedCancel}
                        />
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
