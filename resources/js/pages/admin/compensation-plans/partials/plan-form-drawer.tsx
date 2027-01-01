import { useForm } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AppButton } from '@/components/app-button';
import { AppDrawer } from '@/components/app-drawer';
import { AppInput } from '@/components/app-input';
import {
    AppLocaleTabs,
    type TranslatableValue,
} from '@/components/app-locale-tabs';
import { AppSelect } from '@/components/app-select';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import type { SupportedLocale } from '@/i18n';
import { store, update } from '@/routes/admin/compensation-plans';
import { formatBps, formatMinor, type PlanRow } from './compensation-types';

type Props = {
    open: boolean;
    plan: (PlanRow & {
        name_translations?: Record<string, string>;
        description_translations?: Record<string, string>;
    }) | null;
    payModels: string[];
    onClose: () => void;
};

export function PlanFormDrawer({ open, plan, payModels, onClose }: Props) {
    const { t } = useTranslation('admin');
    const [activeLocale, setActiveLocale] = useState<SupportedLocale>('en');
    const form = useForm<{
        code: string;
        name: TranslatableValue;
        description: TranslatableValue;
        pay_model: string;
        currency: string;
        hourly_rate_minor: number;
        per_booking_flat_minor: number;
        per_booking_percent_bps: number;
        per_shift_flat_minor: number;
        tier_rank: number;
        min_bookings_30d: string;
        min_rating: string;
        active: boolean;
    }>({
        code: '',
        name: { en: '', hi: '' },
        description: { en: '', hi: '' },
        pay_model: payModels[0] ?? 'hybrid',
        currency: 'INR',
        hourly_rate_minor: 0,
        per_booking_flat_minor: 0,
        per_booking_percent_bps: 0,
        per_shift_flat_minor: 0,
        tier_rank: 0,
        min_bookings_30d: '',
        min_rating: '',
        active: true,
    });

    useEffect(() => {
        setActiveLocale('en');
        if (plan) {
            form.setData({
                code: plan.code,
                name: {
                    en: plan.name_translations?.en ?? plan.name ?? '',
                    hi: plan.name_translations?.hi ?? '',
                },
                description: {
                    en:
                        plan.description_translations?.en ??
                        plan.description ??
                        '',
                    hi: plan.description_translations?.hi ?? '',
                },
                pay_model: plan.pay_model,
                currency: plan.currency,
                hourly_rate_minor: plan.hourly_rate_minor,
                per_booking_flat_minor: plan.per_booking_flat_minor,
                per_booking_percent_bps: plan.per_booking_percent_bps,
                per_shift_flat_minor: plan.per_shift_flat_minor,
                tier_rank: plan.tier_rank ?? 0,
                min_bookings_30d:
                    plan.min_bookings_30d != null
                        ? String(plan.min_bookings_30d)
                        : '',
                min_rating:
                    plan.min_rating != null ? String(plan.min_rating) : '',
                active: plan.active,
            });
        } else {
            form.reset();
        }
    }, [plan, open]);

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if (plan) {
            form.put(update.url(plan.id), {
                preserveScroll: true,
                onSuccess: () => onClose(),
            });
            return;
        }

        form.post(store.url(), {
            preserveScroll: true,
            onSuccess: () => {
                form.reset();
                onClose();
            },
        });
    }

    const currency = form.data.currency || 'INR';

    return (
        <AppDrawer
            open={open}
            onOpenChange={(next) => {
                if (!next) {
                    onClose();
                }
            }}
            title={
                plan
                    ? t('compensation_plans.form.title_edit', {
                          plan_name: plan.name,
                      })
                    : t('compensation_plans.form.title')
            }
            description={t('compensation_plans.form.description')}
            className="w-full sm:max-w-2xl!"
        >
            <form onSubmit={handleSubmit} className="space-y-4">
                <AppLocaleTabs
                    value={activeLocale}
                    onChange={setActiveLocale}
                />
                <div className="grid gap-4 sm:grid-cols-2">
                    <AppInput
                        label={t('compensation_plans.form.label_code')}
                        placeholder={t(
                            'compensation_plans.form.placeholder_code',
                        )}
                        value={form.data.code}
                        onChange={(e) => form.setData('code', e.target.value)}
                        error={form.errors.code}
                        required
                    />
                    <AppInput
                        label={`${t('compensation_plans.form.label_name')} (${activeLocale.toUpperCase()})`}
                        placeholder={t(
                            'compensation_plans.form.placeholder_name',
                        )}
                        value={form.data.name[activeLocale] ?? ''}
                        onChange={(e) =>
                            form.setData('name', {
                                ...form.data.name,
                                [activeLocale]: e.target.value,
                            })
                        }
                        error={
                            (form.errors as Record<string, string | undefined>)[
                                `name.${activeLocale}`
                            ] ??
                            (form.errors as Record<string, string | undefined>)[
                                'name.en'
                            ] ??
                            form.errors.name
                        }
                        required={activeLocale === 'en'}
                    />
                    <AppSelect
                        label={t('compensation_plans.form.label_pay_model')}
                        value={form.data.pay_model}
                        onValueChange={(value) =>
                            form.setData('pay_model', value)
                        }
                        options={payModels.map((model) => ({
                            value: model,
                            label: model.replaceAll('_', ' ').toUpperCase(),
                        }))}
                        error={form.errors.pay_model}
                    />
                    <AppInput
                        label={t('compensation_plans.form.label_currency')}
                        placeholder={t(
                            'compensation_plans.form.placeholder_currency',
                        )}
                        maxLength={3}
                        value={form.data.currency}
                        onChange={(e) =>
                            form.setData(
                                'currency',
                                e.target.value.toUpperCase(),
                            )
                        }
                        error={form.errors.currency}
                        required
                    />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                    <AppInput
                        label={t('compensation_plans.form.label_hourly_rate')}
                        type="number"
                        min="0"
                        value={String(form.data.hourly_rate_minor)}
                        onChange={(e) =>
                            form.setData(
                                'hourly_rate_minor',
                                Number(e.target.value) || 0,
                            )
                        }
                        helperText={t(
                            'compensation_plans.form.helper_hourly_rate',
                            {
                                rate: formatMinor(
                                    form.data.hourly_rate_minor,
                                    currency,
                                ),
                            },
                        )}
                        error={form.errors.hourly_rate_minor}
                    />
                    <AppInput
                        label={t('compensation_plans.form.label_shift_flat')}
                        type="number"
                        min="0"
                        value={String(form.data.per_shift_flat_minor)}
                        onChange={(e) =>
                            form.setData(
                                'per_shift_flat_minor',
                                Number(e.target.value) || 0,
                            )
                        }
                        helperText={t(
                            'compensation_plans.form.helper_shift_flat',
                            {
                                rate: formatMinor(
                                    form.data.per_shift_flat_minor,
                                    currency,
                                ),
                            },
                        )}
                        error={form.errors.per_shift_flat_minor}
                    />
                    <AppInput
                        label={t('compensation_plans.form.label_booking_flat')}
                        type="number"
                        min="0"
                        value={String(form.data.per_booking_flat_minor)}
                        onChange={(e) =>
                            form.setData(
                                'per_booking_flat_minor',
                                Number(e.target.value) || 0,
                            )
                        }
                        helperText={t(
                            'compensation_plans.form.helper_booking_flat',
                            {
                                rate: formatMinor(
                                    form.data.per_booking_flat_minor,
                                    currency,
                                ),
                            },
                        )}
                        error={form.errors.per_booking_flat_minor}
                    />
                    <AppInput
                        label={t('compensation_plans.form.label_booking_pct')}
                        type="number"
                        min="0"
                        max="10000"
                        value={String(form.data.per_booking_percent_bps)}
                        onChange={(e) =>
                            form.setData(
                                'per_booking_percent_bps',
                                Number(e.target.value) || 0,
                            )
                        }
                        helperText={t(
                            'compensation_plans.form.helper_booking_pct',
                            {
                                bps: formatBps(
                                    form.data.per_booking_percent_bps,
                                ),
                            },
                        )}
                        error={form.errors.per_booking_percent_bps}
                    />
                </div>

                <div className="space-y-1.5">
                    <Label htmlFor="plan-description">
                        {`${t('compensation_plans.form.label_description')} (${activeLocale.toUpperCase()})`}
                    </Label>
                    <Textarea
                        id="plan-description"
                        rows={3}
                        placeholder={t(
                            'compensation_plans.form.placeholder_description',
                        )}
                        value={form.data.description[activeLocale] ?? ''}
                        onChange={(e) =>
                            form.setData('description', {
                                ...form.data.description,
                                [activeLocale]: e.target.value,
                            })
                        }
                    />
                    {((form.errors as Record<string, string | undefined>)[
                        `description.${activeLocale}`
                    ] ??
                        (form.errors as Record<string, string | undefined>)[
                            'description.en'
                        ] ??
                        form.errors.description) && (
                        <p className="text-xs text-destructive">
                            {(
                                form.errors as Record<
                                    string,
                                    string | undefined
                                >
                            )[`description.${activeLocale}`] ??
                                (
                                    form.errors as Record<
                                        string,
                                        string | undefined
                                    >
                                )['description.en'] ??
                                form.errors.description}
                        </p>
                    )}
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                    <AppInput
                        label={t('compensation_plans.form.label_tier_rank')}
                        type="number"
                        min="0"
                        value={String(form.data.tier_rank)}
                        onChange={(e) =>
                            form.setData(
                                'tier_rank',
                                Number(e.target.value) || 0,
                            )
                        }
                        helperText={t(
                            'compensation_plans.form.helper_tier_rank',
                        )}
                        error={form.errors.tier_rank}
                    />
                    <AppInput
                        label={t('compensation_plans.form.label_min_bookings')}
                        type="number"
                        min="0"
                        placeholder={t(
                            'compensation_plans.form.placeholder_min_bookings',
                        )}
                        value={form.data.min_bookings_30d}
                        onChange={(e) =>
                            form.setData('min_bookings_30d', e.target.value)
                        }
                        error={form.errors.min_bookings_30d}
                    />
                    <AppInput
                        label={t('compensation_plans.form.label_min_rating')}
                        type="number"
                        step="0.1"
                        min="0"
                        max="5"
                        placeholder={t(
                            'compensation_plans.form.placeholder_min_rating',
                        )}
                        value={form.data.min_rating}
                        onChange={(e) =>
                            form.setData('min_rating', e.target.value)
                        }
                        error={form.errors.min_rating}
                    />
                </div>

                <label className="flex items-center gap-2 text-sm">
                    <Checkbox
                        checked={form.data.active}
                        onCheckedChange={(checked) =>
                            form.setData('active', checked === true)
                        }
                    />
                    {t('compensation_plans.form.active')}
                </label>

                <div className="flex justify-end gap-2 pt-2">
                    <AppButton
                        type="button"
                        variant="outline"
                        onClick={onClose}
                        disabled={form.processing}
                    >
                        {t('compensation_plans.form.btn_cancel')}
                    </AppButton>
                    <AppButton type="submit" disabled={form.processing}>
                        {plan
                            ? t('compensation_plans.form.btn_save_changes')
                            : t('compensation_plans.form.btn_create')}
                    </AppButton>
                </div>
            </form>
        </AppDrawer>
    );
}
