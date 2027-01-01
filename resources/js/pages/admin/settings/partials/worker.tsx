import { AppInput } from '@/components/app-input';
import { AppTimePicker } from '@/components/app-time-picker';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import i18n from '@/i18n';
import { useTranslation } from 'react-i18next';

const DAYS = [
    { key: 'mon', label: i18n.t('settings.worker.day_mon') },
    { key: 'tue', label: i18n.t('settings.worker.day_tue') },
    { key: 'wed', label: i18n.t('settings.worker.day_wed') },
    { key: 'thu', label: i18n.t('settings.worker.day_thu') },
    { key: 'fri', label: i18n.t('settings.worker.day_fri') },
    { key: 'sat', label: i18n.t('settings.worker.day_sat') },
    { key: 'sun', label: i18n.t('settings.worker.day_sun') },
] as const;

export type WorkerSettingsData = {
    onboarding_enabled: boolean;
    require_training: boolean;
    auto_approve_documents: boolean;
    auto_approve_clean_shifts: boolean;
    missed_checkout_grace_minutes: number;
    checkout_reminder_minutes: number;
    location_freshness_seconds: number;
    inactivity_offline_minutes: number;
    default_lunch_start: string;
    default_lunch_end: string;
    default_working_hours: Record<string, { start: string; end: string }>;
};

type Props = {
    data: WorkerSettingsData;
    errors: Partial<Record<keyof WorkerSettingsData, string>>;
    onChange: <K extends keyof WorkerSettingsData>(
        key: K,
        value: WorkerSettingsData[K],
    ) => void;
};

export function WorkerSettingsTab({ data, errors, onChange }: Props) {
    const { t } = useTranslation('admin');
    function updateDay(day: string, field: 'start' | 'end', value: string) {
        const current = data.default_working_hours ?? {};
        const dayValue = current[day] ?? { start: '08:00', end: '20:00' };
        onChange('default_working_hours', {
            ...current,
            [day]: { ...dayValue, [field]: value },
        });
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>{t('settings.worker.title')}</CardTitle>
                <CardDescription>
                    {t('settings.worker.subtitle')}
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="flex flex-wrap gap-6">
                    <label className="flex items-center gap-2 text-sm">
                        <Checkbox
                            checked={data.onboarding_enabled}
                            onCheckedChange={(checked) =>
                                onChange('onboarding_enabled', checked === true)
                            }
                        />
                        {t('settings.worker.checkbox_onboarding')}
                    </label>
                    <label className="flex items-center gap-2 text-sm">
                        <Checkbox
                            checked={data.require_training}
                            onCheckedChange={(checked) =>
                                onChange('require_training', checked === true)
                            }
                        />
                        {t('settings.worker.checkbox_require_training')}
                    </label>
                    <label className="flex items-center gap-2 text-sm">
                        <Checkbox
                            checked={data.auto_approve_documents}
                            onCheckedChange={(checked) =>
                                onChange(
                                    'auto_approve_documents',
                                    checked === true,
                                )
                            }
                        />
                        {t('settings.worker.checkbox_auto_approve_documents')}
                    </label>
                    <label className="flex items-center gap-2 text-sm">
                        <Checkbox
                            checked={data.auto_approve_clean_shifts}
                            onCheckedChange={(checked) =>
                                onChange(
                                    'auto_approve_clean_shifts',
                                    checked === true,
                                )
                            }
                        />
                        {t(
                            'settings.worker.checkbox_auto_approve_clean_shifts',
                        )}
                    </label>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                    <AppInput
                        label={t('settings.worker.label_location_freshness')}
                        type="number"
                        min="10"
                        max="3600"
                        value={String(data.location_freshness_seconds)}
                        onChange={(e) =>
                            onChange(
                                'location_freshness_seconds',
                                Number(e.target.value) || 10,
                            )
                        }
                        error={errors.location_freshness_seconds}
                    />
                    <AppInput
                        label={t('settings.worker.label_inactivity_offline')}
                        type="number"
                        min="1"
                        max="1440"
                        value={String(data.inactivity_offline_minutes)}
                        onChange={(e) =>
                            onChange(
                                'inactivity_offline_minutes',
                                Number(e.target.value) || 1,
                            )
                        }
                        error={errors.inactivity_offline_minutes}
                    />
                    <AppInput
                        label={t('settings.worker.label_checkout_reminder')}
                        type="number"
                        min="0"
                        max="240"
                        value={String(data.checkout_reminder_minutes ?? 15)}
                        onChange={(e) =>
                            onChange(
                                'checkout_reminder_minutes',
                                Number(e.target.value) || 0,
                            )
                        }
                        error={errors.checkout_reminder_minutes}
                    />
                    <AppInput
                        label={t('settings.worker.label_missed_checkout_grace')}
                        type="number"
                        min="15"
                        max="720"
                        value={String(
                            data.missed_checkout_grace_minutes ?? 120,
                        )}
                        onChange={(e) =>
                            onChange(
                                'missed_checkout_grace_minutes',
                                Number(e.target.value) || 15,
                            )
                        }
                        error={errors.missed_checkout_grace_minutes}
                    />
                </div>

                <div className="space-y-4 border-t border-border pt-4">
                    <div>
                        <h3 className="text-sm font-medium text-foreground">
                            {t('settings.worker.label_default_worker_schedule')}
                        </h3>
                        <p className="text-xs text-muted-foreground">
                            {t('settings.worker.desc_default_worker_schedule')}
                        </p>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                        <AppTimePicker
                            label={t(
                                'settings.worker.label_default_lunch_start',
                            )}
                            value={data.default_lunch_start || '13:00'}
                            onChange={(val) =>
                                onChange('default_lunch_start', val)
                            }
                            error={errors.default_lunch_start}
                        />
                        <AppTimePicker
                            label={t('settings.worker.label_default_lunch_end')}
                            value={data.default_lunch_end || '14:00'}
                            onChange={(val) =>
                                onChange('default_lunch_end', val)
                            }
                            error={errors.default_lunch_end}
                        />
                    </div>

                    <div className="overflow-hidden rounded-xl border border-border">
                        <div className="grid grid-cols-[1fr_minmax(0,11rem)_auto_minmax(0,11rem)] items-center gap-3 border-b border-border bg-muted/40 px-4 py-2 text-xs font-medium text-muted-foreground">
                            <span>{t('settings.worker.col_day')}</span>
                            <span>{t('settings.worker.col_start')}</span>
                            <span className="w-3" />
                            <span>{t('settings.worker.col_end')}</span>
                        </div>
                        <div className="divide-y divide-border">
                            {DAYS.map(({ key, label }) => {
                                const hours = data.default_working_hours?.[
                                    key
                                ] ?? {
                                    start: '08:00',
                                    end: '20:00',
                                };
                                return (
                                    <div
                                        key={key}
                                        className="grid grid-cols-1 items-center gap-2 px-4 py-2.5 sm:grid-cols-[1fr_minmax(0,11rem)_auto_minmax(0,11rem)] sm:gap-3"
                                    >
                                        <span className="text-sm font-medium text-foreground">
                                            {label}
                                        </span>
                                        <AppTimePicker
                                            value={hours.start}
                                            className="h-9"
                                            onChange={(val) =>
                                                updateDay(key, 'start', val)
                                            }
                                        />
                                        <span className="hidden text-center text-muted-foreground sm:block">
                                            –
                                        </span>
                                        <AppTimePicker
                                            value={hours.end}
                                            className="h-9"
                                            onChange={(val) =>
                                                updateDay(key, 'end', val)
                                            }
                                        />
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
