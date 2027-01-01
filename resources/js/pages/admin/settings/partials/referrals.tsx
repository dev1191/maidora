import { useMemo } from 'react';
import { AppCombobox } from '@/components/app-combobox';
import { AppInput } from '@/components/app-input';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { useTranslation } from 'react-i18next';
import type { CurrencyOption } from './general';

export type ReferralSettingsData = {
    referrals_enabled: boolean;
    customer_reward_amount: string;
    worker_reward_amount: string;
    min_booking_amount_referral: string;
    reward_currency: string;
};

type Props = {
    data: ReferralSettingsData;
    errors: Partial<Record<keyof ReferralSettingsData, string>>;
    currencies: CurrencyOption[];
    onChange: <K extends keyof ReferralSettingsData>(
        key: K,
        value: ReferralSettingsData[K],
    ) => void;
};

export function ReferralSettingsTab({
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
    return (
        <Card>
            <CardHeader>
                <CardTitle>{t('settings.referral.title')}</CardTitle>
                <CardDescription>
                    {t('settings.referral.subtitle')}
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-border p-3">
                    <Checkbox
                        checked={data.referrals_enabled}
                        onCheckedChange={(checked) =>
                            onChange('referrals_enabled', checked === true)
                        }
                    />
                    <div>
                        <Label className="cursor-pointer font-medium">
                            {t('settings.referral.checkbox_enable')}
                        </Label>
                        <p className="text-xs text-muted-foreground">
                            {t('settings.referral.desc_enable')}
                        </p>
                    </div>
                </label>

                <div className="grid gap-4 sm:grid-cols-2">
                    <AppInput
                        label={t('settings.referral.label_customer_reward')}
                        type="number"
                        step="0.01"
                        min="0"
                        value={data.customer_reward_amount}
                        onChange={(e) =>
                            onChange('customer_reward_amount', e.target.value)
                        }
                        error={errors.customer_reward_amount}
                    />
                    <AppInput
                        label={t('settings.referral.label_worker_reward')}
                        type="number"
                        step="0.01"
                        min="0"
                        value={data.worker_reward_amount}
                        onChange={(e) =>
                            onChange('worker_reward_amount', e.target.value)
                        }
                        error={errors.worker_reward_amount}
                    />
                    <AppInput
                        label={t('settings.referral.label_min_booking')}
                        type="number"
                        step="0.01"
                        min="0"
                        value={data.min_booking_amount_referral}
                        onChange={(e) =>
                            onChange(
                                'min_booking_amount_referral',
                                e.target.value,
                            )
                        }
                        error={errors.min_booking_amount_referral}
                    />
                    <AppCombobox
                        id="reward_currency"
                        label={t('settings.referral.label_reward_currency')}
                        placeholder="Select currency..."
                        emptyText="No currencies found."
                        value={data.reward_currency}
                        onValueChange={(value) =>
                            onChange('reward_currency', value.toUpperCase())
                        }
                        options={currencyOptions}
                        error={errors.reward_currency}
                    />
                </div>
            </CardContent>
        </Card>
    );
}
