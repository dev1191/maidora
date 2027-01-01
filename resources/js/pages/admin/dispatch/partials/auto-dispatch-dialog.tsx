import { router } from '@inertiajs/react';
import { Loader2, Radio, RefreshCw } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AppButton } from '@/components/app-button';
import { AppDialog } from '@/components/app-dialog';
import { start } from '@/routes/admin/dispatch';
import type { DispatchBooking, RankedCandidate } from './types';

type Props = {
    booking: DispatchBooking | null;
    onlineWorkersCount: number;
    candidates: RankedCandidate[];
    loadingCandidates: boolean;
    onSearchWorkers?: () => void;
    onClose: () => void;
};

export function AutoDispatchDialog({
    booking,
    onlineWorkersCount,
    candidates,
    loadingCandidates,
    onSearchWorkers,
    onClose,
}: Props) {
    const { t } = useTranslation('admin');
    const [starting, setStarting] = useState(false);
    const noWorkersForInstant =
        booking?.booking_type === 'instant' &&
        !loadingCandidates &&
        candidates.length === 0;

    return (
        <AppDialog
            open={booking !== null}
            onOpenChange={(isOpen) => {
                if (!isOpen && !starting) {
                    onClose();
                }
            }}
            className="sm:max-w-4xl"
            disableOutsideClick
            title={
                booking
                    ? t('dispatch.auto_dispatch.title', {
                          booking_number: booking.booking_number,
                      })
                    : t('dispatch.auto_dispatch.title', {
                          booking_number: '',
                      })
            }
            description={t('dispatch.auto_dispatch.description')}
            footer={
                <div className="flex items-center justify-end gap-2">
                    <AppButton
                        type="button"
                        size="sm"
                        variant="ghost"
                        disabled={starting}
                        onClick={onClose}
                    >
                        {t('dispatch.auto_dispatch.btn_cancel')}
                    </AppButton>
                    {noWorkersForInstant && onSearchWorkers && (
                        <AppButton
                            type="button"
                            size="sm"
                            variant="outline"
                            disabled={loadingCandidates || starting}
                            onClick={onSearchWorkers}
                        >
                            <RefreshCw className="mr-1.5 h-3.5 w-3.5" />
                            {t('dispatch.auto_dispatch.btn_search_workers')}
                        </AppButton>
                    )}
                    <AppButton
                        type="button"
                        size="sm"
                        disabled={
                            starting || loadingCandidates || noWorkersForInstant
                        }
                        onClick={() => {
                            if (!booking) {
                                return;
                            }
                            setStarting(true);
                            router.post(
                                start.url(booking.id),
                                {},
                                {
                                    preserveScroll: true,
                                    onFinish: () => {
                                        setStarting(false);
                                        onClose();
                                    },
                                },
                            );
                        }}
                    >
                        {starting ? (
                            <>
                                <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
                                {t('dispatch.auto_dispatch.btn_dispatching')}
                            </>
                        ) : (
                            <>
                                <Radio className="mr-1.5 h-3.5 w-3.5" />
                                {t('dispatch.auto_dispatch.btn_start')}
                            </>
                        )}
                    </AppButton>
                </div>
            }
        >
            {booking && (
                <div className="space-y-2 rounded-lg border border-border bg-secondary/30 p-3 text-xs">
                    <div className="flex justify-between gap-2">
                        <span className="text-muted-foreground">
                            {t('dispatch.auto_dispatch.customer')}
                        </span>
                        <span className="font-medium text-foreground">
                            {booking.customer_name}
                        </span>
                    </div>
                    <div className="flex justify-between gap-2">
                        <span className="text-muted-foreground">
                            {t('dispatch.auto_dispatch.zone')}
                        </span>
                        <span className="font-medium text-foreground">
                            {booking.zone_name ?? '—'}
                        </span>
                    </div>
                    <div className="flex justify-between gap-2">
                        <span className="text-muted-foreground">
                            {t('dispatch.auto_dispatch.service')}
                        </span>
                        <span className="max-w-[200px] truncate font-medium text-foreground">
                            {booking.items_summary}
                        </span>
                    </div>
                    <div className="flex justify-between gap-2 border-t border-border pt-2">
                        <span className="text-muted-foreground">
                            {t('dispatch.auto_dispatch.online_workers')}
                        </span>
                        <span className="font-semibold text-foreground tabular-nums">
                            {onlineWorkersCount}
                        </span>
                    </div>
                    {booking.booking_type === 'instant' && (
                        <div className="space-y-1.5 border-t border-border pt-2">
                            <p className="font-medium text-foreground">
                                {t('dispatch.auto_dispatch.nearby_workers')}
                            </p>
                            {loadingCandidates ? (
                                <p className="text-muted-foreground">
                                    {t('dispatch.auto_dispatch.loading')}
                                </p>
                            ) : candidates.length > 0 ? (
                                <div className="max-h-36 space-y-1 overflow-y-auto">
                                    {[...candidates]
                                        .sort(
                                            (a, b) =>
                                                a.distance_meters -
                                                b.distance_meters,
                                        )
                                        .map((w) => (
                                            <div
                                                key={w.id}
                                                className="flex items-center justify-between gap-2 rounded bg-background px-2 py-1"
                                            >
                                                <span className="truncate font-medium text-foreground">
                                                    {w.display_name} (
                                                    {w.worker_code})
                                                </span>
                                                <span className="shrink-0 text-muted-foreground tabular-nums">
                                                    {(
                                                        w.distance_meters / 1000
                                                    ).toFixed(1)}{' '}
                                                    km — ★{' '}
                                                    {w.rating_average.toFixed(
                                                        1,
                                                    )}
                                                </span>
                                            </div>
                                        ))}
                                </div>
                            ) : (
                                <p className="text-muted-foreground">
                                    {t('dispatch.auto_dispatch.no_eligible')}
                                </p>
                            )}
                        </div>
                    )}
                </div>
            )}
        </AppDialog>
    );
}
