import { AppInput } from '@/components/app-input';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';

export type WorkerSettingsData = {
    onboarding_enabled: boolean;
    require_training: boolean;
    auto_approve_documents: boolean;
    location_freshness_seconds: number;
    inactivity_offline_minutes: number;
};

type Props = {
    data: WorkerSettingsData;
    errors: Partial<Record<keyof WorkerSettingsData, string>>;
    onChange: <K extends keyof WorkerSettingsData>(
        key: K,
        value: WorkerSettingsData[K],
    ) => void;
};

export function WorkerSettingsTab({ data, errors, onChange }: Props) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Worker Settings</CardTitle>
                <CardDescription>
                    Control worker onboarding, document verification, and live
                    availability thresholds.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-6">
                    <label className="flex items-center gap-2 text-sm">
                        <Checkbox
                            checked={data.onboarding_enabled}
                            onCheckedChange={(checked) =>
                                onChange('onboarding_enabled', checked === true)
                            }
                        />
                        Onboarding enabled
                    </label>
                    <label className="flex items-center gap-2 text-sm">
                        <Checkbox
                            checked={data.require_training}
                            onCheckedChange={(checked) =>
                                onChange('require_training', checked === true)
                            }
                        />
                        Require training
                    </label>
                    <label className="flex items-center gap-2 text-sm">
                        <Checkbox
                            checked={data.auto_approve_documents}
                            onCheckedChange={(checked) =>
                                onChange(
                                    'auto_approve_documents',
                                    checked === true,
                                )
                            }
                        />
                        Auto-approve documents
                    </label>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                    <AppInput
                        label="Location Freshness (Seconds)"
                        type="number"
                        min="10"
                        max="3600"
                        value={String(data.location_freshness_seconds)}
                        onChange={(e) =>
                            onChange(
                                'location_freshness_seconds',
                                Number(e.target.value) || 10,
                            )
                        }
                        error={errors.location_freshness_seconds}
                    />
                    <AppInput
                        label="Inactivity Offline Timeout (Minutes)"
                        type="number"
                        min="1"
                        max="1440"
                        value={String(data.inactivity_offline_minutes)}
                        onChange={(e) =>
                            onChange(
                                'inactivity_offline_minutes',
                                Number(e.target.value) || 1,
                            )
                        }
                        error={errors.inactivity_offline_minutes}
                    />
                </div>
            </CardContent>
        </Card>
    );
}
