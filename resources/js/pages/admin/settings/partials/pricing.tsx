import { CreditCard, Percent, Receipt, Zap } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { AppInput } from '@/components/app-input';
import { AppSelect } from '@/components/app-select';
import { AppTagInput } from '@/components/app-tag-input';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export type PricingSettingsData = {
    tax_label: string;
    default_tax_mode: string;
    default_tax_rate: string;
    platform_fee_type: string;
    platform_fee_amount: string;
    cancellation_fee_amount: string;
    instant_cancel_fee_amount: string;
    pack_refund_fee_amount: string;
    auto_refund_cancelled_booking_to_wallet: boolean;
    rounding_mode: string;
    minimum_booking_amount: string;
    base_hourly_rate: string;
    allowed_durations: string;
    surge_pricing_enabled: boolean;
    max_surge_multiplier: string;
    allow_coupon_stacking: boolean;
    payment_checkout_mode?: string;
    payment_sdk_fallback_to_web?: boolean;
    payment_return_url_prefix?: string | null;
};

type Props = {
    data: PricingSettingsData;
    errors: Partial<Record<keyof PricingSettingsData, string>>;
    onChange: <K extends keyof PricingSettingsData>(
        key: K,
        value: PricingSettingsData[K],
    ) => void;
};

export function PricingSettingsTab({ data, errors, onChange }: Props) {
    const { t } = useTranslation('admin');

    return (
        <Card>
            <CardHeader className="border-b border-border/60 pb-4">
                <CardTitle>{t('settings.pricing.title')}</CardTitle>
                <CardDescription>
                    {t('settings.pricing.subtitle')}
                </CardDescription>
            </CardHeader>
            <CardContent className="pt-5">
                <Tabs defaultValue="tax" className="w-full space-y-5">
                    <TabsList className="flex flex-wrap">
                        <TabsTrigger value="tax" className="gap-1.5">
                            <Percent className="size-3.5" />
                            Tax &amp; Rounding
                        </TabsTrigger>
                        <TabsTrigger value="fees" className="gap-1.5">
                            <Receipt className="size-3.5" />
                            Fees &amp; Refunds
                        </TabsTrigger>
                        <TabsTrigger value="rates" className="gap-1.5">
                            <Zap className="size-3.5" />
                            Rates &amp; Surge
                        </TabsTrigger>
                        <TabsTrigger value="checkout" className="gap-1.5">
                            <CreditCard className="size-3.5" />
                            Payment Checkout
                        </TabsTrigger>
                    </TabsList>

                    <TabsContent value="tax" className="space-y-4">
                        <p className="text-xs text-muted-foreground">
                            Configure how taxes and currency rounding are
                            applied to booking quotes and invoices.
                        </p>
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                            <AppInput
                                label={t('settings.pricing.label_tax_label')}
                                placeholder={t(
                                    'settings.pricing.placeholder_tax_label',
                                )}
                                maxLength={32}
                                value={data.tax_label}
                                onChange={(e) =>
                                    onChange('tax_label', e.target.value)
                                }
                                error={errors.tax_label}
                            />
                            <AppSelect
                                label={t(
                                    'settings.pricing.label_default_tax_mode',
                                )}
                                value={data.default_tax_mode}
                                onValueChange={(value) =>
                                    onChange('default_tax_mode', value)
                                }
                                options={[
                                    {
                                        value: 'exclusive',
                                        label: t(
                                            'settings.pricing.option_tax_exclusive',
                                        ),
                                    },
                                    {
                                        value: 'inclusive',
                                        label: t(
                                            'settings.pricing.option_tax_inclusive',
                                        ),
                                    },
                                ]}
                                error={errors.default_tax_mode}
                            />
                            <AppInput
                                label={t(
                                    'settings.pricing.label_default_tax_rate',
                                )}
                                type="number"
                                step="0.01"
                                min="0"
                                max="100"
                                value={data.default_tax_rate}
                                onChange={(e) =>
                                    onChange('default_tax_rate', e.target.value)
                                }
                                error={errors.default_tax_rate}
                            />
                            <AppSelect
                                label={t(
                                    'settings.pricing.label_rounding_mode',
                                )}
                                value={data.rounding_mode}
                                onValueChange={(value) =>
                                    onChange('rounding_mode', value)
                                }
                                options={[
                                    {
                                        value: 'half_up',
                                        label: t(
                                            'settings.pricing.option_half_up',
                                        ),
                                    },
                                    {
                                        value: 'floor',
                                        label: t(
                                            'settings.pricing.option_floor',
                                        ),
                                    },
                                    {
                                        value: 'ceil',
                                        label: t(
                                            'settings.pricing.option_ceil',
                                        ),
                                    },
                                ]}
                                error={errors.rounding_mode}
                            />
                        </div>
                    </TabsContent>

                    <TabsContent value="fees" className="space-y-5">
                        <p className="text-xs text-muted-foreground">
                            Manage platform fees, cancellation penalties, and
                            automatic wallet refund behavior.
                        </p>
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            <AppSelect
                                label={t(
                                    'settings.pricing.label_platform_fee_type',
                                )}
                                value={data.platform_fee_type}
                                onValueChange={(value) =>
                                    onChange('platform_fee_type', value)
                                }
                                options={[
                                    {
                                        value: 'fixed',
                                        label: t(
                                            'settings.pricing.option_fixed_amount',
                                        ),
                                    },
                                    {
                                        value: 'percentage',
                                        label: t(
                                            'settings.pricing.option_percentage',
                                        ),
                                    },
                                ]}
                                error={errors.platform_fee_type}
                            />
                            <AppInput
                                label={t(
                                    'settings.pricing.label_platform_fee_amount',
                                )}
                                type="number"
                                step="0.01"
                                min="0"
                                value={data.platform_fee_amount}
                                onChange={(e) =>
                                    onChange(
                                        'platform_fee_amount',
                                        e.target.value,
                                    )
                                }
                                error={errors.platform_fee_amount}
                            />
                            <AppInput
                                label={t(
                                    'settings.pricing.label_cancellation_fee',
                                )}
                                type="number"
                                step="0.01"
                                min="0"
                                value={data.cancellation_fee_amount}
                                onChange={(e) =>
                                    onChange(
                                        'cancellation_fee_amount',
                                        e.target.value,
                                    )
                                }
                                error={errors.cancellation_fee_amount}
                            />
                            <AppInput
                                label={t(
                                    'settings.pricing.label_instant_cancel_fee',
                                )}
                                type="number"
                                step="0.01"
                                min="0"
                                value={data.instant_cancel_fee_amount}
                                onChange={(e) =>
                                    onChange(
                                        'instant_cancel_fee_amount',
                                        e.target.value,
                                    )
                                }
                                error={errors.instant_cancel_fee_amount}
                            />
                            <AppInput
                                label={t(
                                    'settings.pricing.label_pack_refund_fee',
                                )}
                                type="number"
                                step="0.01"
                                min="0"
                                value={data.pack_refund_fee_amount}
                                onChange={(e) =>
                                    onChange(
                                        'pack_refund_fee_amount',
                                        e.target.value,
                                    )
                                }
                                error={errors.pack_refund_fee_amount}
                            />
                        </div>
                        <label className="flex items-center gap-2 rounded-lg border border-border bg-muted/30 px-3.5 py-2.5 text-sm">
                            <Checkbox
                                checked={
                                    data.auto_refund_cancelled_booking_to_wallet
                                }
                                onCheckedChange={(checked) =>
                                    onChange(
                                        'auto_refund_cancelled_booking_to_wallet',
                                        checked === true,
                                    )
                                }
                            />
                            {t('settings.pricing.checkbox_auto_refund')}
                        </label>
                    </TabsContent>

                    <TabsContent value="rates" className="space-y-5">
                        <p className="text-xs text-muted-foreground">
                            Set baseline hourly rates, allowed booking
                            durations, surge multiplier caps, and coupon rules.
                        </p>
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            <AppInput
                                label={t(
                                    'settings.pricing.label_base_hourly_rate',
                                )}
                                type="number"
                                step="0.01"
                                min="0"
                                value={data.base_hourly_rate}
                                onChange={(e) =>
                                    onChange('base_hourly_rate', e.target.value)
                                }
                                error={errors.base_hourly_rate}
                            />
                            <AppInput
                                label={t(
                                    'settings.pricing.label_min_booking_amount',
                                )}
                                type="number"
                                step="0.01"
                                min="0"
                                value={data.minimum_booking_amount}
                                onChange={(e) =>
                                    onChange(
                                        'minimum_booking_amount',
                                        e.target.value,
                                    )
                                }
                                error={errors.minimum_booking_amount}
                            />
                            <AppInput
                                label={t(
                                    'settings.pricing.label_max_surge_multiplier',
                                )}
                                type="number"
                                step="0.1"
                                min="1"
                                max="10"
                                value={data.max_surge_multiplier}
                                onChange={(e) =>
                                    onChange(
                                        'max_surge_multiplier',
                                        e.target.value,
                                    )
                                }
                                error={errors.max_surge_multiplier}
                            />
                        </div>
                        <AppTagInput
                            label={t(
                                'settings.pricing.label_allowed_durations',
                            )}
                            inputMode="numeric"
                            placeholder={t(
                                'settings.pricing.placeholder_allowed_durations',
                            )}
                            helperText={t(
                                'settings.pricing.helper_allowed_durations',
                            )}
                            value={data.allowed_durations
                                .split(',')
                                .map((item) => item.trim())
                                .filter(Boolean)}
                            onChange={(tags) =>
                                onChange('allowed_durations', tags.join(', '))
                            }
                            error={errors.allowed_durations}
                        />
                        <div className="flex flex-wrap gap-3">
                            <label className="flex items-center gap-2 rounded-lg border border-border bg-muted/30 px-3.5 py-2.5 text-sm">
                                <Checkbox
                                    checked={data.surge_pricing_enabled}
                                    onCheckedChange={(checked) =>
                                        onChange(
                                            'surge_pricing_enabled',
                                            checked === true,
                                        )
                                    }
                                />
                                {t('settings.pricing.checkbox_surge')}
                            </label>
                            <label className="flex items-center gap-2 rounded-lg border border-border bg-muted/30 px-3.5 py-2.5 text-sm">
                                <Checkbox
                                    checked={data.allow_coupon_stacking}
                                    onCheckedChange={(checked) =>
                                        onChange(
                                            'allow_coupon_stacking',
                                            checked === true,
                                        )
                                    }
                                />
                                {t('settings.pricing.checkbox_coupon_stacking')}
                            </label>
                        </div>
                    </TabsContent>

                    <TabsContent value="checkout" className="space-y-5">
                        <p className="text-xs text-muted-foreground">
                            Global default checkout mode for mobile apps.
                            Individual gateways can override this under Settings
                            → Payment Gateways.
                        </p>
                        <div className="grid gap-4 sm:grid-cols-2">
                            <AppSelect
                                label="Default Payment Mode"
                                value={data.payment_checkout_mode || 'web'}
                                onValueChange={(value) =>
                                    onChange('payment_checkout_mode', value)
                                }
                                options={[
                                    {
                                        value: 'web',
                                        label: 'Web Checkout (Hosted)',
                                    },
                                    { value: 'sdk', label: 'Native SDK' },
                                ]}
                                error={errors.payment_checkout_mode}
                            />
                            <AppInput
                                label="Return URL Prefix (optional)"
                                placeholder="https://your-domain.com/api/v1/payments/"
                                value={data.payment_return_url_prefix ?? ''}
                                onChange={(e) =>
                                    onChange(
                                        'payment_return_url_prefix',
                                        e.target.value,
                                    )
                                }
                                error={errors.payment_return_url_prefix}
                            />
                        </div>
                        <label className="flex items-center gap-2 rounded-lg border border-border bg-muted/30 px-3.5 py-2.5 text-sm">
                            <Checkbox
                                checked={
                                    data.payment_sdk_fallback_to_web ?? true
                                }
                                onCheckedChange={(checked) =>
                                    onChange(
                                        'payment_sdk_fallback_to_web',
                                        checked === true,
                                    )
                                }
                            />
                            Fall back to web checkout if native SDK fails to
                            open
                        </label>
                    </TabsContent>
                </Tabs>
            </CardContent>
        </Card>
    );
}
