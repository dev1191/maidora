import { useMemo } from 'react';
import { AppCombobox } from '@/components/app-combobox';
import { AppInput } from '@/components/app-input';
import { AppSelect } from '@/components/app-select';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import i18n from '@/i18n';
import { useTranslation } from 'react-i18next';
import type { CurrencyOption } from './general';

export type PayoutSettingsData = {
    payouts_enabled: boolean;
    payout_mode: string;
    payout_schedule: string;
    payout_day_of_week: number | null;
    minimum_payout_amount: string;
    payout_currency: string;
    default_payout_method: string;
    allowed_payout_methods: string[];
    earning_hold_hours: number;
    platform_payout_fee: string;
    automatic_payouts_enabled: boolean;
};

type Props = {
    data: PayoutSettingsData;
    errors: Partial<Record<keyof PayoutSettingsData, string>>;
    currencies: CurrencyOption[];
    onChange: <K extends keyof PayoutSettingsData>(
        key: K,
        value: PayoutSettingsData[K],
    ) => void;
};

const PAYOUT_METHODS = [
    {
        value: 'bank_transfer',
        label: i18n.t('settings.payout.option_bank_transfer'),
    },
    { value: 'manual', label: i18n.t('settings.payout.option_manual') },
];

export function PayoutSettingsTab({
    data,
    errors,
    currencies,
    onChange,
}: Props) {
    const { t } = useTranslation('admin');
    const currencyOptions = useMemo(
        () =>
            currencies.map((c) => ({
                value: c.code,
                label: c.symbol
                    ? `${c.code} — ${c.name} (${c.symbol})`
                    : `${c.code} — ${c.name}`,
            })),
        [currencies],
    );
    const toggleMethod = (method: string, checked: boolean) => {
        const next = checked
            ? Array.from(new Set([...data.allowed_payout_methods, method]))
            : data.allowed_payout_methods.filter((item) => item !== method);
        onChange('allowed_payout_methods', next);
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>{t('settings.payout.title')}</CardTitle>
                <CardDescription>
                    {t('settings.payout.subtitle')}
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-6">
                    <label className="flex items-center gap-2 text-sm">
                        <Checkbox
                            checked={data.payouts_enabled}
                            onCheckedChange={(checked) =>
                                onChange('payouts_enabled', checked === true)
                            }
                        />
                        {t('settings.payout.checkbox_payouts_enabled')}
                    </label>
                    <label className="flex items-center gap-2 text-sm">
                        <Checkbox
                            checked={data.automatic_payouts_enabled}
                            onCheckedChange={(checked) =>
                                onChange(
                                    'automatic_payouts_enabled',
                                    checked === true,
                                )
                            }
                        />
                        {t('settings.payout.checkbox_automatic')}
                    </label>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                    <AppSelect
                        label={t('settings.payout.label_payout_mode')}
                        value={data.payout_mode}
                        onValueChange={(value) =>
                            onChange('payout_mode', value)
                        }
                        options={[
                            { value: 'manual', label: 'Manual' },
                            { value: 'automatic', label: 'Automatic' },
                        ]}
                        error={errors.payout_mode}
                    />
                    <AppSelect
                        label={t('settings.payout.label_payout_schedule')}
                        value={data.payout_schedule}
                        onValueChange={(value) =>
                            onChange('payout_schedule', value)
                        }
                        options={[
                            { value: 'daily', label: 'Daily' },
                            { value: 'weekly', label: 'Weekly' },
                            { value: 'biweekly', label: 'Biweekly' },
                            { value: 'monthly', label: 'Monthly' },
                        ]}
                        error={errors.payout_schedule}
                    />
                    <AppSelect
                        label={t('settings.payout.label_default_payout_method')}
                        value={data.default_payout_method}
                        onValueChange={(value) =>
                            onChange('default_payout_method', value)
                        }
                        options={PAYOUT_METHODS}
                        error={errors.default_payout_method}
                    />
                </div>

                <div className="grid gap-4 sm:grid-cols-4">
                    <AppInput
                        label={t('settings.payout.label_min_payout')}
                        type="number"
                        step="0.01"
                        min="0"
                        value={data.minimum_payout_amount}
                        onChange={(e) =>
                            onChange('minimum_payout_amount', e.target.value)
                        }
                        error={errors.minimum_payout_amount}
                    />
                    <AppCombobox
                        id="payout_currency"
                        label={t('settings.payout.label_payout_currency')}
                        placeholder="Select currency..."
                        emptyText="No currencies found."
                        value={data.payout_currency}
                        onValueChange={(value) =>
                            onChange('payout_currency', value.toUpperCase())
                        }
                        options={currencyOptions}
                        error={errors.payout_currency}
                    />
                    <AppInput
                        label={t('settings.payout.label_earning_hold')}
                        type="number"
                        min="0"
                        value={String(data.earning_hold_hours)}
                        onChange={(e) =>
                            onChange(
                                'earning_hold_hours',
                                Number(e.target.value) || 0,
                            )
                        }
                        error={errors.earning_hold_hours}
                    />
                    <AppInput
                        label={t('settings.payout.label_platform_fee')}
                        type="number"
                        step="0.01"
                        min="0"
                        value={data.platform_payout_fee}
                        onChange={(e) =>
                            onChange('platform_payout_fee', e.target.value)
                        }
                        error={errors.platform_payout_fee}
                    />
                </div>

                <div className="space-y-2 rounded-lg border p-3">
                    <Label className="text-xs tracking-wide text-muted-foreground uppercase">
                        {t('settings.payout.label_allowed_methods')}
                    </Label>
                    <div className="flex flex-wrap gap-4">
                        {PAYOUT_METHODS.map((method) => (
                            <label
                                key={method.value}
                                className="flex items-center gap-2 text-sm"
                            >
                                <Checkbox
                                    checked={data.allowed_payout_methods.includes(
                                        method.value,
                                    )}
                                    onCheckedChange={(checked) =>
                                        toggleMethod(
                                            method.value,
                                            checked === true,
                                        )
                                    }
                                />
                                {method.label}
                            </label>
                        ))}
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
