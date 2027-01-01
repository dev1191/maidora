import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { useTranslation } from 'react-i18next';

export type NotificationSettingsData = {
    push_enabled: boolean;
    sms_enabled: boolean;
    realtime_enabled: boolean;
    sms_fallback_for_offers: boolean;
};

type Props = {
    data: NotificationSettingsData;
    onChange: <K extends keyof NotificationSettingsData>(
        key: K,
        value: NotificationSettingsData[K],
    ) => void;
};

export function NotificationSettingsTab({ data, onChange }: Props) {
    const { t } = useTranslation('admin');
    return (
        <Card>
            <CardHeader>
                <CardTitle>{t('settings.notifications.title')}</CardTitle>
                <CardDescription>
                    {t('settings.notifications.subtitle')}
                </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
                <label className="flex items-center gap-3 rounded-lg border p-3 text-sm">
                    <Checkbox
                        checked={data.push_enabled}
                        onCheckedChange={(checked) =>
                            onChange('push_enabled', checked === true)
                        }
                    />
                    {t('settings.notifications.checkbox_push')}
                </label>
                <label className="flex items-center gap-3 rounded-lg border p-3 text-sm">
                    <Checkbox
                        checked={data.sms_enabled}
                        onCheckedChange={(checked) =>
                            onChange('sms_enabled', checked === true)
                        }
                    />
                    {t('settings.notifications.checkbox_sms')}
                </label>
                <label className="flex items-center gap-3 rounded-lg border p-3 text-sm">
                    <Checkbox
                        checked={data.realtime_enabled}
                        onCheckedChange={(checked) =>
                            onChange('realtime_enabled', checked === true)
                        }
                    />
                    {t('settings.notifications.checkbox_realtime')}
                </label>
                <label className="flex items-center gap-3 rounded-lg border p-3 text-sm">
                    <Checkbox
                        checked={data.sms_fallback_for_offers}
                        onCheckedChange={(checked) =>
                            onChange(
                                'sms_fallback_for_offers',
                                checked === true,
                            )
                        }
                    />
                    {t('settings.notifications.checkbox_sms_fallback')}
                </label>
            </CardContent>
        </Card>
    );
}
