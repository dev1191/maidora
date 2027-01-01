import { Plus, Save, X } from 'lucide-react';
import type { InertiaFormProps } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { AppButton } from '@/components/app-button';
import { AppDatePicker } from '@/components/app-date-picker';
import { AppInput } from '@/components/app-input';
import { AppSelect } from '@/components/app-select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';

export type CouponFormData = {
    code: string;
    name: string;
    description: string;
    discount_type: 'percentage' | 'fixed';
    discount_value: string;
    max_discount_amount: string;
    min_booking_amount: string;
    usage_limit_total: string;
    usage_limit_per_user: string;
    first_booking_only: boolean;
    starts_at: string;
    expires_at: string;
    is_active: boolean;
    category_ids: number[];
    service_ids: number[];
};

export type CouponOptionItem = {
    id: number;
    name: string;
};

export type DiscountTypeOption = {
    value: 'percentage' | 'fixed';
    label: string;
};

type Props = {
    form: InertiaFormProps<CouponFormData>;
    editingId: number | null;
    categories: CouponOptionItem[];
    services: CouponOptionItem[];
    discountTypes: DiscountTypeOption[];
    onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
    onReset: () => void;
};

export function CouponFormPartial({
    form,
    editingId,
    categories,
    services,
    discountTypes,
    onSubmit,
    onReset,
}: Props) {
    const { t } = useTranslation('admin');
    const toggleSelection = (
        field: 'category_ids' | 'service_ids',
        id: number,
        checked: boolean,
    ) => {
        const current = form.data[field];
        form.setData(
            field,
            checked
                ? Array.from(new Set([...current, id]))
                : current.filter((item) => item !== id),
        );
    };

    return (
        <Card className="lg:col-span-5">
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
                <CardTitle>
                    {editingId !== null
                        ? t('coupons.form.title_edit')
                        : t('coupons.form.title')}
                </CardTitle>
                {editingId !== null && (
                    <AppButton
                        type="button"
                        size="sm"
                        variant="ghost"
                        icon={<Plus className="h-4 w-4" />}
                        onClick={onReset}
                    >
                        {t('coupons.form.btn_new')}
                    </AppButton>
                )}
            </CardHeader>
            <CardContent>
                <form onSubmit={onSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                        <AppInput
                            id="coupon-code"
                            label={t('coupons.form.label_code')}
                            value={form.data.code}
                            onChange={(e) =>
                                form.setData(
                                    'code',
                                    e.target.value.toUpperCase(),
                                )
                            }
                            placeholder={t('coupons.form.placeholder_code')}
                            error={form.errors.code}
                        />
                        <AppInput
                            id="coupon-name"
                            label={t('coupons.form.label_name')}
                            value={form.data.name}
                            onChange={(e) =>
                                form.setData('name', e.target.value)
                            }
                            placeholder={t('coupons.form.placeholder_name')}
                            error={form.errors.name}
                        />
                    </div>

                    <AppInput
                        id="coupon-description"
                        label={t('coupons.form.label_description')}
                        value={form.data.description}
                        onChange={(e) =>
                            form.setData('description', e.target.value)
                        }
                        placeholder={t('coupons.form.placeholder_description')}
                        error={form.errors.description}
                    />

                    <div className="grid grid-cols-2 gap-3">
                        <AppSelect
                            id="discount-type"
                            label={t('coupons.form.label_discount_type')}
                            value={form.data.discount_type}
                            onValueChange={(value) =>
                                form.setData(
                                    'discount_type',
                                    value as 'percentage' | 'fixed',
                                )
                            }
                            options={discountTypes}
                            error={form.errors.discount_type}
                        />
                        <AppInput
                            id="discount-value"
                            label={t('coupons.form.label_discount_value')}
                            type="number"
                            step="0.01"
                            min="0.01"
                            value={form.data.discount_value}
                            onChange={(e) =>
                                form.setData('discount_value', e.target.value)
                            }
                            error={form.errors.discount_value}
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <AppInput
                            id="max-discount"
                            label={t('coupons.form.label_max_discount')}
                            type="number"
                            step="0.01"
                            min="0"
                            value={form.data.max_discount_amount}
                            onChange={(e) =>
                                form.setData(
                                    'max_discount_amount',
                                    e.target.value,
                                )
                            }
                            placeholder={t(
                                'coupons.form.placeholder_max_discount',
                            )}
                            error={form.errors.max_discount_amount}
                        />
                        <AppInput
                            id="min-booking"
                            label={t('coupons.form.label_min_booking')}
                            type="number"
                            step="0.01"
                            min="0"
                            value={form.data.min_booking_amount}
                            onChange={(e) =>
                                form.setData(
                                    'min_booking_amount',
                                    e.target.value,
                                )
                            }
                            placeholder={t(
                                'coupons.form.placeholder_min_booking',
                            )}
                            error={form.errors.min_booking_amount}
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <AppInput
                            id="limit-total"
                            label={t('coupons.form.label_limit_total')}
                            type="number"
                            min="1"
                            value={form.data.usage_limit_total}
                            onChange={(e) =>
                                form.setData(
                                    'usage_limit_total',
                                    e.target.value,
                                )
                            }
                            placeholder={t(
                                'coupons.form.placeholder_limit_total',
                            )}
                            error={form.errors.usage_limit_total}
                        />
                        <AppInput
                            id="limit-user"
                            label={t('coupons.form.label_limit_user')}
                            type="number"
                            min="1"
                            value={form.data.usage_limit_per_user}
                            onChange={(e) =>
                                form.setData(
                                    'usage_limit_per_user',
                                    e.target.value,
                                )
                            }
                            placeholder={t(
                                'coupons.form.placeholder_limit_user',
                            )}
                            error={form.errors.usage_limit_per_user}
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <AppDatePicker
                            id="starts-at"
                            label={t('coupons.form.label_starts_at')}
                            withTime
                            clearable
                            placeholder={t(
                                'coupons.form.placeholder_starts_at',
                            )}
                            value={form.data.starts_at}
                            onChange={(value) =>
                                form.setData('starts_at', value)
                            }
                            error={form.errors.starts_at}
                        />
                        <AppDatePicker
                            id="expires-at"
                            label={t('coupons.form.label_expires_at')}
                            withTime
                            clearable
                            placeholder={t(
                                'coupons.form.placeholder_expires_at',
                            )}
                            value={form.data.expires_at}
                            onChange={(value) =>
                                form.setData('expires_at', value)
                            }
                            error={form.errors.expires_at}
                        />
                    </div>

                    <div className="flex flex-wrap gap-4 pt-1">
                        <label className="flex items-center gap-2 text-sm">
                            <Checkbox
                                checked={form.data.first_booking_only}
                                onCheckedChange={(checked) =>
                                    form.setData(
                                        'first_booking_only',
                                        checked === true,
                                    )
                                }
                            />
                            {t('coupons.form.first_booking_only')}
                        </label>
                        <label className="flex items-center gap-2 text-sm">
                            <Checkbox
                                checked={form.data.is_active}
                                onCheckedChange={(checked) =>
                                    form.setData('is_active', checked === true)
                                }
                            />
                            {t('coupons.form.active')}
                        </label>
                    </div>

                    {categories.length > 0 && (
                        <div className="space-y-2 rounded-md border p-3">
                            <Label className="text-xs tracking-wide text-muted-foreground uppercase">
                                {t('coupons.form.applicable_categories')}
                            </Label>
                            <div className="grid max-h-32 grid-cols-2 gap-2 overflow-y-auto">
                                {categories.map((category) => (
                                    <label
                                        key={category.id}
                                        className="flex items-center gap-2 text-sm"
                                    >
                                        <Checkbox
                                            checked={form.data.category_ids.includes(
                                                category.id,
                                            )}
                                            onCheckedChange={(checked) =>
                                                toggleSelection(
                                                    'category_ids',
                                                    category.id,
                                                    checked === true,
                                                )
                                            }
                                        />
                                        <span className="truncate">
                                            {category.name}
                                        </span>
                                    </label>
                                ))}
                            </div>
                        </div>
                    )}

                    {services.length > 0 && (
                        <div className="space-y-2 rounded-md border p-3">
                            <Label className="text-xs tracking-wide text-muted-foreground uppercase">
                                {t('coupons.form.applicable_services')}
                            </Label>
                            <div className="grid max-h-36 grid-cols-2 gap-2 overflow-y-auto">
                                {services.map((service) => (
                                    <label
                                        key={service.id}
                                        className="flex items-center gap-2 text-sm"
                                    >
                                        <Checkbox
                                            checked={form.data.service_ids.includes(
                                                service.id,
                                            )}
                                            onCheckedChange={(checked) =>
                                                toggleSelection(
                                                    'service_ids',
                                                    service.id,
                                                    checked === true,
                                                )
                                            }
                                        />
                                        <span className="truncate">
                                            {service.name}
                                        </span>
                                    </label>
                                ))}
                            </div>
                        </div>
                    )}

                    <div className="flex items-center gap-2">
                        <AppButton
                            type="submit"
                            loading={form.processing}
                            loadingText={
                                editingId !== null
                                    ? t('coupons.form.loading_update')
                                    : t('coupons.form.loading_create')
                            }
                            icon={
                                editingId !== null ? (
                                    <Save className="h-4 w-4" />
                                ) : (
                                    <Plus className="h-4 w-4" />
                                )
                            }
                        >
                            {editingId !== null
                                ? t('coupons.form.btn_update')
                                : t('coupons.form.btn_create')}
                        </AppButton>
                        {editingId !== null && (
                            <AppButton
                                type="button"
                                variant="destructive"
                                icon={<X className="h-4 w-4" />}
                                onClick={onReset}
                            >
                                {t('coupons.form.btn_cancel')}
                            </AppButton>
                        )}
                    </div>
                </form>
            </CardContent>
        </Card>
    );
}
