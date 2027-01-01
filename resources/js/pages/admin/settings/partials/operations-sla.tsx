import { useForm } from '@inertiajs/react';
import { AppButton } from '@/components/app-button';
import { AppInput } from '@/components/app-input';
import { update } from '@/routes/admin/settings/sla';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { useTranslation } from 'react-i18next';

export type OperationsSlaSettingsData = {
    dispatch_searching_alert_minutes: number;
    ticket_high_priority_response_minutes: number;
    ticket_normal_response_minutes: number;
    worker_verification_review_hours: number;
    safety_issue_acknowledge_minutes: number;
    finance_exception_review_hours: number;
    grace_time_minutes?: number;
    on_time_bonus_minor?: number;
    late_penalty_minor?: number;
    absent_penalty_minor?: number;
    late_cancel_fee_minor?: number;
    door_wait_minutes?: number;
    max_earnings_date_range_days?: number;
};

export function OperationsSlaTab({
    initial,
}: {
    initial: OperationsSlaSettingsData;
}) {
    const { t } = useTranslation('admin');
    const form = useForm(initial);

    function submit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        form.put(update().url, { preserveScroll: true });
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>{t('settings.operations_sla.title')}</CardTitle>
                <CardDescription>
                    {t('settings.operations_sla.subtitle')}
                </CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={submit} className="grid gap-4 md:grid-cols-2">
                    <AppInput
                        label={t(
                            'settings.operations_sla.label_dispatch_searching',
                        )}
                        type="number"
                        min={1}
                        value={form.data.dispatch_searching_alert_minutes}
                        onChange={(e) =>
                            form.setData(
                                'dispatch_searching_alert_minutes',
                                Number(e.target.value),
                            )
                        }
                        error={form.errors.dispatch_searching_alert_minutes}
                    />
                    <AppInput
                        label={t(
                            'settings.operations_sla.label_ticket_high_priority',
                        )}
                        type="number"
                        min={1}
                        value={form.data.ticket_high_priority_response_minutes}
                        onChange={(e) =>
                            form.setData(
                                'ticket_high_priority_response_minutes',
                                Number(e.target.value),
                            )
                        }
                        error={
                            form.errors.ticket_high_priority_response_minutes
                        }
                    />
                    <AppInput
                        label={t('settings.operations_sla.label_ticket_normal')}
                        type="number"
                        min={1}
                        value={form.data.ticket_normal_response_minutes}
                        onChange={(e) =>
                            form.setData(
                                'ticket_normal_response_minutes',
                                Number(e.target.value),
                            )
                        }
                        error={form.errors.ticket_normal_response_minutes}
                    />
                    <AppInput
                        label={t(
                            'settings.operations_sla.label_worker_verification',
                        )}
                        type="number"
                        min={1}
                        value={form.data.worker_verification_review_hours}
                        onChange={(e) =>
                            form.setData(
                                'worker_verification_review_hours',
                                Number(e.target.value),
                            )
                        }
                        error={form.errors.worker_verification_review_hours}
                    />
                    <AppInput
                        label={t('settings.operations_sla.label_safety_issue')}
                        type="number"
                        min={1}
                        value={form.data.safety_issue_acknowledge_minutes}
                        onChange={(e) =>
                            form.setData(
                                'safety_issue_acknowledge_minutes',
                                Number(e.target.value),
                            )
                        }
                        error={form.errors.safety_issue_acknowledge_minutes}
                    />
                    <AppInput
                        label={t(
                            'settings.operations_sla.label_finance_exception',
                        )}
                        type="number"
                        min={1}
                        value={form.data.finance_exception_review_hours}
                        onChange={(e) =>
                            form.setData(
                                'finance_exception_review_hours',
                                Number(e.target.value),
                            )
                        }
                        error={form.errors.finance_exception_review_hours}
                    />
                    <AppInput
                        label={t('settings.operations_sla.label_grace_time')}
                        type="number"
                        min={0}
                        value={form.data.grace_time_minutes ?? 10}
                        onChange={(e) =>
                            form.setData(
                                'grace_time_minutes',
                                Number(e.target.value),
                            )
                        }
                        error={form.errors.grace_time_minutes}
                    />
                    <AppInput
                        label={t('settings.operations_sla.label_door_wait')}
                        type="number"
                        min={0}
                        value={form.data.door_wait_minutes ?? 10}
                        onChange={(e) =>
                            form.setData(
                                'door_wait_minutes',
                                Number(e.target.value),
                            )
                        }
                        error={form.errors.door_wait_minutes}
                    />
                    <AppInput
                        label={t('settings.operations_sla.label_on_time_bonus')}
                        type="number"
                        min={0}
                        value={form.data.on_time_bonus_minor ?? 5000}
                        onChange={(e) =>
                            form.setData(
                                'on_time_bonus_minor',
                                Number(e.target.value),
                            )
                        }
                        error={form.errors.on_time_bonus_minor}
                    />
                    <AppInput
                        label={t('settings.operations_sla.label_late_penalty')}
                        type="number"
                        min={0}
                        value={form.data.late_penalty_minor ?? 5000}
                        onChange={(e) =>
                            form.setData(
                                'late_penalty_minor',
                                Number(e.target.value),
                            )
                        }
                        error={form.errors.late_penalty_minor}
                    />
                    <AppInput
                        label={t(
                            'settings.operations_sla.label_absent_penalty',
                        )}
                        type="number"
                        min={0}
                        value={form.data.absent_penalty_minor ?? 20000}
                        onChange={(e) =>
                            form.setData(
                                'absent_penalty_minor',
                                Number(e.target.value),
                            )
                        }
                        error={form.errors.absent_penalty_minor}
                    />
                    <AppInput
                        label={t(
                            'settings.operations_sla.label_late_cancel_fee',
                        )}
                        type="number"
                        min={0}
                        value={form.data.late_cancel_fee_minor ?? 5000}
                        onChange={(e) =>
                            form.setData(
                                'late_cancel_fee_minor',
                                Number(e.target.value),
                            )
                        }
                        error={form.errors.late_cancel_fee_minor}
                    />
                    <AppInput
                        label={t(
                            'settings.operations_sla.label_max_earnings_date_range',
                        )}
                        type="number"
                        min={1}
                        value={form.data.max_earnings_date_range_days ?? 90}
                        onChange={(e) =>
                            form.setData(
                                'max_earnings_date_range_days',
                                Number(e.target.value),
                            )
                        }
                        error={form.errors.max_earnings_date_range_days}
                    />
                    <div className="md:col-span-2">
                        <AppButton type="submit" loading={form.processing}>
                            {t('settings.operations_sla.btn_save')}
                        </AppButton>
                    </div>
                </form>
            </CardContent>
        </Card>
    );
}
