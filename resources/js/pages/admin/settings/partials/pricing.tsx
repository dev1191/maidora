import { AppInput } from '@/components/app-input';
import { AppTagInput } from '@/components/app-tag-input';
import { AppSelect } from '@/components/app-select';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';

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
    return (
        <Card>
            <CardHeader>
                <CardTitle>Pricing & Tax Settings</CardTitle>
                <CardDescription>
                    Configure tax labels, platform fees, cancellation fees,
                    surge caps, and coupon stacking.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
                <div className="flex flex-wrap gap-6">
                    <label className="flex items-center gap-2 text-sm">
                        <Checkbox
                            checked={data.surge_pricing_enabled}
                            onCheckedChange={(checked) =>
                                onChange(
                                    'surge_pricing_enabled',
                                    checked === true,
                                )
                            }
                        />
                        Surge pricing enabled
                    </label>
                    <label className="flex items-center gap-2 text-sm">
                        <Checkbox
                            checked={data.allow_coupon_stacking}
                            onCheckedChange={(checked) =>
                                onChange(
                                    'allow_coupon_stacking',
                                    checked === true,
                                )
                            }
                        />
                        Allow coupon stacking
                    </label>
                    <label className="flex items-center gap-2 text-sm">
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
                        Auto-refund cancelled bookings to wallet
                    </label>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                    <AppInput
                        label="Tax Label"
                        placeholder="GST / VAT / Tax"
                        maxLength={32}
                        value={data.tax_label}
                        onChange={(e) => onChange('tax_label', e.target.value)}
                        error={errors.tax_label}
                    />
                    <AppSelect
                        label="Default Tax Mode"
                        value={data.default_tax_mode}
                        onValueChange={(value) =>
                            onChange('default_tax_mode', value)
                        }
                        options={[
                            { value: 'exclusive', label: 'Tax Exclusive' },
                            { value: 'inclusive', label: 'Tax Inclusive' },
                        ]}
                        error={errors.default_tax_mode}
                    />
                    <AppInput
                        label="Default Tax Rate (%)"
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
                        label="Platform Fee Type"
                        value={data.platform_fee_type}
                        onValueChange={(value) =>
                            onChange('platform_fee_type', value)
                        }
                        options={[
                            { value: 'fixed', label: 'Fixed Amount' },
                            { value: 'percentage', label: 'Percentage (%)' },
                        ]}
                        error={errors.platform_fee_type}
                    />
                    <AppInput
                        label="Platform Fee Amount"
                        type="number"
                        step="0.01"
                        min="0"
                        value={data.platform_fee_amount}
                        onChange={(e) =>
                            onChange('platform_fee_amount', e.target.value)
                        }
                        error={errors.platform_fee_amount}
                    />
                    <AppInput
                        label="Cancellation Fee Amount"
                        type="number"
                        step="0.01"
                        min="0"
                        value={data.cancellation_fee_amount}
                        onChange={(e) =>
                            onChange('cancellation_fee_amount', e.target.value)
                        }
                        error={errors.cancellation_fee_amount}
                    />
                    <AppInput
                        label="Instant Cancel Fee Amount"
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
                        label="Pack Refund Fee Amount"
                        type="number"
                        step="0.01"
                        min="0"
                        value={data.pack_refund_fee_amount}
                        onChange={(e) =>
                            onChange('pack_refund_fee_amount', e.target.value)
                        }
                        error={errors.pack_refund_fee_amount}
                    />
                    <AppSelect
                        label="Rounding Mode"
                        value={data.rounding_mode}
                        onValueChange={(value) =>
                            onChange('rounding_mode', value)
                        }
                        options={[
                            { value: 'half_up', label: 'Half Up' },
                            { value: 'floor', label: 'Floor' },
                            { value: 'ceil', label: 'Ceiling' },
                        ]}
                        error={errors.rounding_mode}
                    />
                    <AppInput
                        label="Base Hourly Rate"
                        type="number"
                        step="0.01"
                        min="0"
                        value={data.base_hourly_rate}
                        onChange={(e) =>
                            onChange('base_hourly_rate', e.target.value)
                        }
                        error={errors.base_hourly_rate}
                    />
                    <AppTagInput
                        label="Allowed Durations (minutes)"
                        inputMode="numeric"
                        placeholder="Add minutes (e.g. 60) and press Enter"
                        helperText="Press Enter or comma to add. Backspace or × to remove."
                        value={data.allowed_durations
                            .split(',')
                            .map((item) => item.trim())
                            .filter(Boolean)}
                        onChange={(tags) =>
                            onChange('allowed_durations', tags.join(', '))
                        }
                        error={errors.allowed_durations}
                    />
                    <AppInput
                        label="Minimum Booking Amount"
                        type="number"
                        step="0.01"
                        min="0"
                        value={data.minimum_booking_amount}
                        onChange={(e) =>
                            onChange('minimum_booking_amount', e.target.value)
                        }
                        error={errors.minimum_booking_amount}
                    />
                    <AppInput
                        label="Max Surge Multiplier"
                        type="number"
                        step="0.1"
                        min="1"
                        max="10"
                        value={data.max_surge_multiplier}
                        onChange={(e) =>
                            onChange('max_surge_multiplier', e.target.value)
                        }
                        error={errors.max_surge_multiplier}
                    />
                </div>
            </CardContent>
        </Card>
    );
}
