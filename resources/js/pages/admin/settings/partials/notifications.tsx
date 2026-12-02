import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';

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
    return (
        <Card>
            <CardHeader>
                <CardTitle>Notification Settings</CardTitle>
                <CardDescription>
                    Enable or disable push, SMS, and real-time notification
                    channels across the platform.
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
                    Push notifications enabled (FCM)
                </label>
                <label className="flex items-center gap-3 rounded-lg border p-3 text-sm">
                    <Checkbox
                        checked={data.sms_enabled}
                        onCheckedChange={(checked) =>
                            onChange('sms_enabled', checked === true)
                        }
                    />
                    SMS notifications enabled
                </label>
                <label className="flex items-center gap-3 rounded-lg border p-3 text-sm">
                    <Checkbox
                        checked={data.realtime_enabled}
                        onCheckedChange={(checked) =>
                            onChange('realtime_enabled', checked === true)
                        }
                    />
                    Realtime WebSocket broadcasts enabled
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
                    SMS fallback for worker job offers
                </label>
            </CardContent>
        </Card>
    );
}
