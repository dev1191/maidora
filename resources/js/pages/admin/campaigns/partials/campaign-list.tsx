import { router } from '@inertiajs/react';
import {
    Image as ImageIcon,
    Pencil,
    Play,
    Pause,
    Send,
    Trash2,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { StatusBadge } from '@/components/admin/status-badge';
import { AppButton } from '@/components/app-button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
    destroy as destroyCampaign,
    send as sendCampaign,
    status as updateCampaignStatus,
} from '@/routes/admin/campaigns';

export type CampaignItem = {
    id: number;
    name: string;
    code: string;
    description: string | null;
    channel: 'push' | 'sms' | 'email' | 'in_app';
    status:
        | 'draft'
        | 'scheduled'
        | 'active'
        | 'paused'
        | 'completed'
        | 'cancelled';
    audience_type:
        | 'all_customers'
        | 'new_customers'
        | 'repeat_customers'
        | 'inactive_customers'
        | 'all_workers'
        | 'active_workers'
        | 'inactive_workers'
        | 'all_users';
    coupon_id: number | null;
    coupon_code: string | null;
    subject: string | null;
    message: string;
    starts_at: string | null;
    ends_at: string | null;
    sent_count: number;
    created_by_name: string | null;
    zone_ids: number[];
    zone_names: string[];
    image_url: string | null;
    thumb_url: string | null;
};

type Props = {
    campaigns: CampaignItem[];
    canManage: boolean;
    onEdit: (campaign: CampaignItem) => void;
};

export function CampaignListPartial({ campaigns, canManage, onEdit }: Props) {
    const { t } = useTranslation('admin');
    return (
        <Card className={canManage ? 'lg:col-span-7' : ''}>
            <CardHeader>
                <CardTitle>{t('campaigns.list.existing')}</CardTitle>
            </CardHeader>
            <CardContent>
                {campaigns.length === 0 ? (
                    <p className="text-sm text-muted-foreground">
                        {t('campaigns.list.empty')}
                    </p>
                ) : (
                    <div className="space-y-3">
                        {campaigns.map((campaign) => (
                            <div
                                key={campaign.id}
                                className="flex flex-wrap items-start justify-between gap-4 rounded-lg border p-4"
                            >
                                <div className="flex min-w-0 flex-1 items-start gap-4">
                                    <div className="flex h-20 w-40 shrink-0 items-center justify-center overflow-hidden rounded-md border bg-muted/40">
                                        {campaign.thumb_url ? (
                                            <img
                                                src={campaign.thumb_url}
                                                alt={campaign.name}
                                                width={160}
                                                height={80}
                                                className="h-full w-full object-cover"
                                            />
                                        ) : (
                                            <ImageIcon className="h-6 w-6 text-muted-foreground" />
                                        )}
                                    </div>
                                    <div className="min-w-0 space-y-1.5">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <span className="font-mono text-sm font-semibold">
                                                {campaign.code}
                                            </span>
                                            <span className="text-sm font-medium">
                                                {campaign.name}
                                            </span>
                                            <StatusBadge
                                                status={campaign.status}
                                            />
                                            <Badge variant="outline">
                                                {campaign.channel.toUpperCase()}
                                            </Badge>
                                            {campaign.coupon_code && (
                                                <Badge variant="secondary">
                                                    {t(
                                                        'campaigns.list.coupon',
                                                        {
                                                            code: campaign.coupon_code,
                                                        },
                                                    )}
                                                </Badge>
                                            )}
                                        </div>

                                        <p className="text-sm text-muted-foreground">
                                            {campaign.message}
                                        </p>

                                        <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
                                            <span>
                                                {t('campaigns.list.audience')}:{' '}
                                                {campaign.audience_type.replaceAll(
                                                    '_',
                                                    ' ',
                                                )}
                                            </span>
                                            <span>·</span>
                                            <span>
                                                {t('campaigns.list.zones')}:{' '}
                                                {campaign.zone_names.length > 0
                                                    ? campaign.zone_names.join(
                                                          ', ',
                                                      )
                                                    : t(
                                                          'campaigns.list.all_zones',
                                                      )}
                                            </span>
                                            <span>·</span>
                                            <span>
                                                {t('campaigns.list.sent', {
                                                    count: campaign.sent_count,
                                                })}
                                            </span>
                                        </div>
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
                                            onClick={() => onEdit(campaign)}
                                        >
                                            {t('campaigns.list.btn_edit')}
                                        </AppButton>
                                        <AppButton
                                            type="button"
                                            size="sm"
                                            variant="outline"
                                            icon={
                                                campaign.status === 'active' ? (
                                                    <Pause className="h-3.5 w-3.5" />
                                                ) : (
                                                    <Play className="h-3.5 w-3.5" />
                                                )
                                            }
                                            onClick={() =>
                                                router.patch(
                                                    updateCampaignStatus(
                                                        campaign.id,
                                                    ).url,
                                                    {
                                                        status:
                                                            campaign.status ===
                                                            'active'
                                                                ? 'paused'
                                                                : 'active',
                                                    },
                                                    { preserveScroll: true },
                                                )
                                            }
                                        >
                                            {campaign.status === 'active'
                                                ? t('campaigns.list.btn_pause')
                                                : t(
                                                      'campaigns.list.btn_activate',
                                                  )}
                                        </AppButton>
                                        <AppButton
                                            type="button"
                                            size="sm"
                                            icon={
                                                <Send className="h-3.5 w-3.5" />
                                            }
                                            onClick={() =>
                                                router.post(
                                                    sendCampaign(campaign.id)
                                                        .url,
                                                    {},
                                                    { preserveScroll: true },
                                                )
                                            }
                                        >
                                            {t('campaigns.list.btn_send')}
                                        </AppButton>
                                        <AppButton
                                            type="button"
                                            size="icon"
                                            variant="destructive"
                                            aria-label={t(
                                                'campaigns.list.aria_delete',
                                                {
                                                    code: campaign.code,
                                                },
                                            )}
                                            icon={
                                                <Trash2 className="h-3.5 w-3.5" />
                                            }
                                            onClick={() =>
                                                router.delete(
                                                    destroyCampaign(campaign.id)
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
