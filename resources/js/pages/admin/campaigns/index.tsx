import { Head, useForm, usePage } from '@inertiajs/react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Badge } from '@/components/ui/badge';
import {
    store as storeCampaign,
    update as updateCampaign,
} from '@/routes/admin/campaigns';
import {
    type CampaignCouponOption,
    type CampaignFormData,
    CampaignFormPartial,
    type CampaignZoneOption,
    type SelectOption,
} from './partials/campaign-form';
import {
    type CampaignItem,
    CampaignListPartial,
} from './partials/campaign-list';

type Props = {
    campaigns: CampaignItem[];
    coupons: CampaignCouponOption[];
    zones: CampaignZoneOption[];
    channels: SelectOption[];
    statuses: SelectOption[];
};

const DEFAULT_CAMPAIGN_FORM: CampaignFormData = {
    name: '',
    code: '',
    description: '',
    channel: 'push',
    status: 'draft',
    audience_type: 'all_customers',
    coupon_id: '',
    subject: '',
    message: '',
    starts_at: '',
    ends_at: '',
    zone_ids: [],
    image: null,
    remove_image: false,
};

export default function CampaignsIndex({
    campaigns,
    coupons,
    zones,
    channels,
    statuses,
}: Props) {
    const { t } = useTranslation('admin');
    const { auth } = usePage().props;
    const permissions = new Set(auth.permissions ?? []);
    const isSuperAdmin = (auth.roles ?? []).includes('super_admin');
    const canManage = isSuperAdmin || permissions.has('campaigns.manage');

    const [editingId, setEditingId] = useState<number | null>(null);
    const form = useForm<CampaignFormData>(DEFAULT_CAMPAIGN_FORM);

    const editingCampaign =
        editingId !== null
            ? (campaigns.find((item) => item.id === editingId) ?? null)
            : null;

    const resetToCreate = () => {
        setEditingId(null);
        form.setData(DEFAULT_CAMPAIGN_FORM);
        form.clearErrors();
    };

    const startEditing = (campaign: CampaignItem) => {
        setEditingId(campaign.id);
        form.clearErrors();
        form.setData({
            name: campaign.name,
            code: campaign.code,
            description: campaign.description ?? '',
            channel: campaign.channel,
            status: campaign.status,
            audience_type: campaign.audience_type,
            coupon_id:
                campaign.coupon_id !== null ? String(campaign.coupon_id) : '',
            subject: campaign.subject ?? '',
            message: campaign.message,
            starts_at: campaign.starts_at ?? '',
            ends_at: campaign.ends_at ?? '',
            zone_ids: campaign.zone_ids,
            image: null,
            remove_image: false,
        });
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (editingId !== null) {
            form.transform((data) => ({
                ...data,
                ...(data.image instanceof File ? { image: data.image } : {}),
                _method: 'put',
            }));
            form.post(updateCampaign.url(editingId), {
                forceFormData: true,
                preserveScroll: true,
                onSuccess: () => resetToCreate(),
            });
            return;
        }

        form.transform((data) => ({
            ...data,
            ...(data.image instanceof File ? { image: data.image } : {}),
        }));
        form.post(storeCampaign().url, {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => resetToCreate(),
        });
    };

    return (
        <>
            <Head title={t('campaigns.title')} />

            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
                    <div>
                        <h1 className="text-2xl font-semibold tracking-tight">
                            {t('campaigns.title')}
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            {t('campaigns.subtitle')}
                        </p>
                    </div>
                    <Badge variant="secondary">
                        {t('campaigns.total', { count: campaigns.length })}
                    </Badge>
                </div>

                <div
                    className={`grid gap-6 ${canManage ? 'lg:grid-cols-12' : ''}`}
                >
                    {canManage && (
                        <CampaignFormPartial
                            form={form}
                            editingId={editingId}
                            existingImageUrl={
                                editingCampaign?.image_url ?? null
                            }
                            coupons={coupons}
                            zones={zones}
                            channels={channels}
                            statuses={statuses}
                            onSubmit={handleSubmit}
                            onReset={resetToCreate}
                        />
                    )}

                    <CampaignListPartial
                        campaigns={campaigns}
                        canManage={canManage}
                        onEdit={startEditing}
                    />
                </div>
            </div>
        </>
    );
}
