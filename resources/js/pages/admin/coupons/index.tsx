import { Head, useForm, usePage } from '@inertiajs/react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Badge } from '@/components/ui/badge';
import {
    store as storeCoupon,
    update as updateCoupon,
} from '@/routes/admin/coupons';
import {
    type CouponFormData,
    CouponFormPartial,
    type CouponOptionItem,
    type DiscountTypeOption,
} from './partials/coupon-form';
import { type CouponItem, CouponListPartial } from './partials/coupon-list';

type Props = {
    coupons: CouponItem[];
    categories: CouponOptionItem[];
    services: CouponOptionItem[];
    discountTypes: DiscountTypeOption[];
};

const DEFAULT_COUPON_FORM: CouponFormData = {
    code: '',
    name: '',
    description: '',
    discount_type: 'percentage',
    discount_value: '10',
    max_discount_amount: '',
    min_booking_amount: '',
    usage_limit_total: '',
    usage_limit_per_user: '',
    first_booking_only: false,
    starts_at: '',
    expires_at: '',
    is_active: true,
    category_ids: [],
    service_ids: [],
};

export default function CouponsIndex({
    coupons,
    categories,
    services,
    discountTypes,
}: Props) {
    const { t } = useTranslation('admin');
    const { auth } = usePage().props;
    const permissions = new Set(auth.permissions ?? []);
    const isSuperAdmin = (auth.roles ?? []).includes('super_admin');
    const canManage = isSuperAdmin || permissions.has('coupons.manage');

    const [editingId, setEditingId] = useState<number | null>(null);
    const form = useForm<CouponFormData>(DEFAULT_COUPON_FORM);

    const resetToCreate = () => {
        setEditingId(null);
        form.setData(DEFAULT_COUPON_FORM);
        form.clearErrors();
    };

    const startEditing = (coupon: CouponItem) => {
        setEditingId(coupon.id);
        form.clearErrors();
        form.setData({
            code: coupon.code,
            name: coupon.name,
            description: coupon.description ?? '',
            discount_type: coupon.discount_type,
            discount_value: String(coupon.discount_value),
            max_discount_amount:
                coupon.max_discount_amount !== null
                    ? String(coupon.max_discount_amount)
                    : '',
            min_booking_amount:
                coupon.min_booking_amount !== null
                    ? String(coupon.min_booking_amount)
                    : '',
            usage_limit_total:
                coupon.usage_limit_total !== null
                    ? String(coupon.usage_limit_total)
                    : '',
            usage_limit_per_user:
                coupon.usage_limit_per_user !== null
                    ? String(coupon.usage_limit_per_user)
                    : '',
            first_booking_only: coupon.first_booking_only,
            starts_at: coupon.starts_at ?? '',
            expires_at: coupon.expires_at ?? '',
            is_active: coupon.is_active,
            category_ids: coupon.category_ids,
            service_ids: coupon.service_ids,
        });
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (editingId !== null) {
            form.put(updateCoupon(editingId).url, {
                preserveScroll: true,
                onSuccess: () => resetToCreate(),
            });
            return;
        }

        form.post(storeCoupon().url, {
            preserveScroll: true,
            onSuccess: () => resetToCreate(),
        });
    };

    return (
        <>
            <Head title={t('coupons.title')} />

            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
                    <div>
                        <h1 className="text-2xl font-semibold tracking-tight">
                            {t('coupons.title')}
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            {t('coupons.subtitle')}
                        </p>
                    </div>
                    <Badge variant="secondary">
                        {t('coupons.total', { count: coupons.length })}
                    </Badge>
                </div>

                <div
                    className={`grid gap-6 ${canManage ? 'lg:grid-cols-12' : ''}`}
                >
                    {canManage && (
                        <CouponFormPartial
                            form={form}
                            editingId={editingId}
                            categories={categories}
                            services={services}
                            discountTypes={discountTypes}
                            onSubmit={handleSubmit}
                            onReset={resetToCreate}
                        />
                    )}

                    <CouponListPartial
                        coupons={coupons}
                        canManage={canManage}
                        onEdit={startEditing}
                    />
                </div>
            </div>
        </>
    );
}
