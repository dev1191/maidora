import { useForm } from '@inertiajs/react';
import { type SyntheticEvent, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { AppButton } from '@/components/app-button';
import { AppDrawer } from '@/components/app-drawer';
import { AppInput } from '@/components/app-input';
import { AppSelect } from '@/components/app-select';
import { Badge } from '@/components/ui/badge';
import { assign } from '@/routes/admin/dispatch';
import type { DispatchBooking, OnlineWorker, RankedCandidate } from './types';

type Props = {
    booking: DispatchBooking;
    onlineWorkers: OnlineWorker[];
    candidates: RankedCandidate[];
    loadingCandidates: boolean;
    onClose: () => void;
};

export function ManualAssignCard({
    booking,
    onlineWorkers,
    candidates,
    loadingCandidates,
    onClose,
}: Props) {
    const { t } = useTranslation('admin');
    const form = useForm({
        worker_id: booking.assigned_worker
            ? String(booking.assigned_worker.id)
            : '',
        override_reason: '',
    });

    useEffect(() => {
        form.setData({
            worker_id: booking.assigned_worker
                ? String(booking.assigned_worker.id)
                : '',
            override_reason: '',
        });
        // Preset only when the drawer opens for a booking.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [booking.id]);

    function handleSubmit(e: SyntheticEvent<HTMLFormElement>) {
        e.preventDefault();

        form.post(assign.url(booking.id), {
            preserveScroll: true,
            onSuccess: () => {
                form.reset();
                onClose();
            },
        });
    }

    return (
        <AppDrawer
            open
            onOpenChange={(isOpen) => {
                if (!isOpen) {
                    onClose();
                }
            }}
            title={t('dispatch.manual_assign.title', {
                booking_number: booking.booking_number,
            })}
            description={t('dispatch.manual_assign.description')}
        >
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1.5">
                    <p className="text-sm font-medium">
                        {t('dispatch.manual_assign.ranked_candidates')}
                    </p>
                    {loadingCandidates ? (
                        <p className="text-xs text-muted-foreground">
                            {t('dispatch.manual_assign.loading')}
                        </p>
                    ) : candidates.length > 0 ? (
                        <div className="max-h-44 space-y-1.5 overflow-y-auto rounded-md border p-2">
                            {candidates.map((candidate) => {
                                const selected =
                                    form.data.worker_id ===
                                    String(candidate.id);

                                return (
                                    <AppButton
                                        key={candidate.id}
                                        type="button"
                                        variant={
                                            selected ? 'secondary' : 'ghost'
                                        }
                                        size="sm"
                                        aria-pressed={selected}
                                        className="w-full justify-between"
                                        onClick={() =>
                                            form.setData(
                                                'worker_id',
                                                String(candidate.id),
                                            )
                                        }
                                    >
                                        <span>
                                            {candidate.display_name} (
                                            {(
                                                candidate.distance_meters / 1000
                                            ).toFixed(1)}{' '}
                                            km)
                                        </span>
                                        <Badge
                                            variant="secondary"
                                            className="tabular-nums"
                                        >
                                            Score {candidate.score.toFixed(2)}
                                        </Badge>
                                    </AppButton>
                                );
                            })}
                        </div>
                    ) : (
                        <p className="text-xs text-muted-foreground">
                            {t('dispatch.manual_assign.no_candidates')}
                        </p>
                    )}
                </div>

                <AppSelect
                    label={t('dispatch.manual_assign.label_worker')}
                    value={form.data.worker_id || '__none'}
                    onValueChange={(value) => form.setData('worker_id', value)}
                    options={[
                        {
                            value: '__none',
                            label: t('dispatch.manual_assign.select_worker'),
                            disabled: true,
                        },
                        ...onlineWorkers.map((w) => ({
                            value: String(w.id),
                            label: `${w.display_name} (${w.worker_code}) — ${w.availability_status}`,
                        })),
                    ]}
                    error={form.errors.worker_id}
                />

                <AppInput
                    id="override_reason"
                    label={t('dispatch.manual_assign.label_override_reason')}
                    value={form.data.override_reason}
                    onChange={(e) =>
                        form.setData('override_reason', e.target.value)
                    }
                    placeholder={t(
                        'dispatch.manual_assign.placeholder_override_reason',
                    )}
                    error={form.errors.override_reason}
                />

                <div className="flex items-center gap-2 pt-2">
                    <AppButton
                        type="submit"
                        size="sm"
                        disabled={form.processing}
                    >
                        {t('dispatch.manual_assign.btn_confirm')}
                    </AppButton>
                    <AppButton
                        type="button"
                        size="sm"
                        variant="ghost"
                        onClick={onClose}
                    >
                        {t('dispatch.manual_assign.btn_cancel')}
                    </AppButton>
                </div>
            </form>
        </AppDrawer>
    );
}
