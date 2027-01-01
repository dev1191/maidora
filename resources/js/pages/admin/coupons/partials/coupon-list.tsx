import { router } from '@inertiajs/react';
import { Pencil, Power, Trash2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { StatusBadge } from '@/components/admin/status-badge';
import { AppButton } from '@/components/app-button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
    destroy as destroyCoupon,
    toggle as toggleCoupon,
} from '@/routes/admin/coupons';

export type CouponItem = {
    id: number;
    code: string;
    name: string;
    description: string | null;
    discount_type: 'percentage' | 'fixed';
    discount_value: number;
    max_discount_amount: number | null;
    min_booking_amount: number | null;
    usage_limit_total: number | null;
    usage_limit_per_user: number | null;
    used_count: number;
    usages_count: number;
    first_booking_only: boolean;
    starts_at: string | null;
    expires_at: string | null;
    is_active: boolean;
    is_currently_valid: boolean;
    created_by_name: string | null;
    category_ids: number[];
    category_names: string[];
    service_ids: number[];
    service_names: string[];
};

type Props = {
    coupons: CouponItem[];
    canManage: boolean;
    onEdit: (coupon: CouponItem) => void;
};

export function CouponListPartial({ coupons, canManage, onEdit }: Props) {
    const { t } = useTranslation('admin');
    return (
        <Card className={canManage ? 'lg:col-span-7' : ''}>
            <CardHeader>
                <CardTitle>{t('coupons.list.existing')}</CardTitle>
            </CardHeader>
            <CardContent>
                {coupons.length === 0 ? (
                    <p className="text-sm text-muted-foreground">
                        {t('coupons.list.no_coupons')}
                    </p>
                ) : (
                    <div className="space-y-3">
                        {coupons.map((coupon) => (
                            <div
                                key={coupon.id}
                                className="flex flex-wrap items-start justify-between gap-4 rounded-lg border p-4"
                            >
                                <div className="space-y-1.5">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <span className="font-mono text-sm font-semibold">
                                            {coupon.code}
                                        </span>
                                        <span className="text-sm font-medium">
                                            {coupon.name}
                                        </span>
                                        <StatusBadge
                                            status={
                                                coupon.is_active
                                                    ? 'active'
                                                    : 'inactive'
                                            }
                                        />
                                        {coupon.first_booking_only && (
                                            <Badge variant="outline">
                                                {t(
                                                    'coupons.list.first_booking',
                                                )}
                                            </Badge>
                                        )}
                                    </div>

                                    <p className="text-sm text-muted-foreground">
                                        {coupon.discount_type === 'percentage'
                                            ? `${coupon.discount_value}${t(
                                                  'coupons.list.off',
                                              )}`
                                            : `${coupon.discount_value} ${t(
                                                  'coupons.list.fixed_off',
                                              )}`}
                                        {coupon.max_discount_amount !== null &&
                                            ` (${t('coupons.list.max', {
                                                amount: coupon.max_discount_amount,
                                            })})`}
                                        {coupon.min_booking_amount !== null &&
                                            ` · ${t('coupons.list.min_order', {
                                                amount: coupon.min_booking_amount,
                                            })}`}
                                        {` · ${t('coupons.list.used', {
                                            count: coupon.used_count,
                                        })}`}
                                        {coupon.usage_limit_total !== null &&
                                            `/${coupon.usage_limit_total}`}
                                    </p>

                                    <div className="flex flex-wrap gap-1.5 text-xs text-muted-foreground">
                                        <span>
                                            {t('coupons.list.categories')}:{' '}
                                            {coupon.category_names.length > 0
                                                ? coupon.category_names.join(
                                                      ', ',
                                                  )
                                                : t('coupons.list.all')}
                                        </span>
                                        <span>·</span>
                                        <span>
                                            {t('coupons.list.services')}:{' '}
                                            {coupon.service_names.length > 0
                                                ? coupon.service_names.join(
                                                      ', ',
                                                  )
                                                : t('coupons.list.all')}
                                        </span>
                                    </div>
                                </div>

                                {canManage && (
                                    <div className="flex items-center gap-2">
                                        <AppButton
                                            type="button"
                                            size="sm"
                                            variant="outline"
                                            icon={
                                                <Pencil className="h-3.5 w-3.5" />
                                            }
                                            onClick={() => onEdit(coupon)}
                                        >
                                            {t('coupons.list.btn_edit')}
                                        </AppButton>
                                        <AppButton
                                            type="button"
                                            size="sm"
                                            variant="outline"
                                            icon={
                                                <Power className="h-3.5 w-3.5" />
                                            }
                                            onClick={() =>
                                                router.patch(
                                                    toggleCoupon(coupon.id).url,
                                                    {},
                                                    { preserveScroll: true },
                                                )
                                            }
                                        >
                                            {coupon.is_active
                                                ? t('coupons.list.btn_disable')
                                                : t('coupons.list.btn_enable')}
                                        </AppButton>
                                        <AppButton
                                            type="button"
                                            size="icon"
                                            variant="destructive"
                                            aria-label={t(
                                                'coupons.list.aria_delete',
                                                {
                                                    code: coupon.code,
                                                },
                                            )}
                                            icon={
                                                <Trash2 className="h-3.5 w-3.5" />
                                            }
                                            onClick={() =>
                                                router.delete(
                                                    destroyCoupon(coupon.id)
                                                        .url,
                                                    { preserveScroll: true },
                                                )
                                            }
                                        />
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
