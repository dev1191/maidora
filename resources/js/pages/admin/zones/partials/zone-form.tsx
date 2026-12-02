import type { InertiaFormProps } from '@inertiajs/react';
import { Plus, Save } from 'lucide-react';
import type { LatLngPair } from '@/components/admin/zone-geofence-map';
import { AppButton } from '@/components/app-button';
import { AppCombobox } from '@/components/app-combobox';
import { AppInput } from '@/components/app-input';
import { Badge } from '@/components/ui/badge';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';

export type ZoneItem = {
    id: number;
    name: string;
    code: string;
    active: boolean;
    center_latitude: number;
    center_longitude: number;
    dispatch_radius_km: number;
    geometry: LatLngPair[] | null;
    timezone: string;
    operating_hours: Array<{
        weekday: number;
        opens_at: string;
        closes_at: string;
        is_closed: boolean;
    }>;
};

export type ZoneFormState = {
    name: string;
    code: string;
    center_latitude: string;
    center_longitude: string;
    dispatch_radius_km: string;
    geometry: LatLngPair[] | null;
    timezone: string;
    active: boolean;
};

export const DEFAULT_ZONE_FORM_VALUES: ZoneFormState = {
    name: '',
    code: '',
    center_latitude: '27.7172',
    center_longitude: '85.3240',
    dispatch_radius_km: '6',
    geometry: null,
    timezone: 'Asia/Kathmandu',
    active: true,
};

type ZoneFormPartialProps = {
    form: InertiaFormProps<ZoneFormState>;
    selectedZone: ZoneItem | null;
    timezones?: string[];
    draftRadiusKm: number;
    draftGeometryCount: number;
    onRadiusChange: (radiusKm: number) => void;
    onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
    onCancelEdit: () => void;
};

export function ZoneFormPartial({
    form,
    selectedZone,
    timezones = [],
    draftRadiusKm,
    draftGeometryCount,
    onRadiusChange,
    onSubmit,
    onCancelEdit,
}: ZoneFormPartialProps) {
    const timezoneOptions = (
        timezones.includes(form.data.timezone) || !form.data.timezone
            ? timezones
            : [form.data.timezone, ...timezones]
    ).map((tz) => ({
        label: tz,
        value: tz,
    }));
    return (
        <Card className="lg:col-span-4">
            <CardHeader>
                <CardTitle>
                    {selectedZone
                        ? `Edit ${selectedZone.name}`
                        : 'Create Service Zone'}
                </CardTitle>
                <CardDescription>
                    {selectedZone
                        ? 'Update coordinates, dispatch radius, or polygon geofence.'
                        : 'Adds 7-day default operating hours (07:00–20:00).'}
                </CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={onSubmit} className="space-y-4">
                    <AppInput
                        id="zone-name"
                        label="Zone Name"
                        value={form.data.name}
                        onChange={(e) => form.setData('name', e.target.value)}
                        error={form.errors.name}
                        required
                    />
                    <AppInput
                        id="zone-code"
                        label="Code"
                        value={form.data.code}
                        onChange={(e) =>
                            form.setData('code', e.target.value.toUpperCase())
                        }
                        placeholder="PATAN-CORE"
                        error={form.errors.code}
                        required
                    />
                    <div className="grid grid-cols-2 gap-3">
                        <AppInput
                            id="zone-lat"
                            label="Center Lat"
                            value={form.data.center_latitude}
                            onChange={(e) =>
                                form.setData('center_latitude', e.target.value)
                            }
                            error={form.errors.center_latitude}
                            required
                        />
                        <AppInput
                            id="zone-lng"
                            label="Center Lng"
                            value={form.data.center_longitude}
                            onChange={(e) =>
                                form.setData('center_longitude', e.target.value)
                            }
                            error={form.errors.center_longitude}
                            required
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                        <AppInput
                            id="zone-radius"
                            label="Radius (km)"
                            type="number"
                            step="0.5"
                            min="0.5"
                            max="100"
                            value={form.data.dispatch_radius_km}
                            onChange={(e) =>
                                form.setData(
                                    'dispatch_radius_km',
                                    e.target.value,
                                )
                            }
                            error={form.errors.dispatch_radius_km}
                            required
                        />
                        <AppCombobox
                            id="zone-tz"
                            label="Timezone"
                            placeholder="Select timezone..."
                            emptyText="No timezones found."
                            value={form.data.timezone}
                            onValueChange={(value) =>
                                form.setData('timezone', value)
                            }
                            options={timezoneOptions}
                            error={form.errors.timezone}
                            required
                        />
                    </div>

                    {draftGeometryCount < 3 && (
                        <div className="space-y-1.5">
                            <div className="flex items-center justify-between text-xs text-muted-foreground">
                                <span>Live Radius Preview</span>
                                <span className="font-medium text-foreground tabular-nums">
                                    {draftRadiusKm} km
                                </span>
                            </div>
                            <input
                                type="range"
                                min="0.5"
                                max="30"
                                step="0.5"
                                value={Math.min(30, draftRadiusKm)}
                                onChange={(e) =>
                                    onRadiusChange(
                                        Number.parseFloat(e.target.value),
                                    )
                                }
                                aria-label="Dispatch radius in kilometers"
                                className="h-2 w-full cursor-pointer accent-primary focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.99] disabled:pointer-events-none disabled:opacity-50"
                            />
                        </div>
                    )}

                    <div className="flex items-center justify-between rounded-[10px] border border-border bg-secondary/40 px-3 py-2 text-xs">
                        <span className="text-muted-foreground">
                            Geofence Boundary
                        </span>
                        <Badge variant="outline">
                            {draftGeometryCount >= 3
                                ? `Polygon (${draftGeometryCount} pts)`
                                : `${draftRadiusKm} km radius`}
                        </Badge>
                    </div>

                    <div className="flex flex-col gap-2">
                        <AppButton
                            type="submit"
                            className="w-full"
                            loading={form.processing}
                            icon={selectedZone ? <Save /> : <Plus />}
                        >
                            {selectedZone ? 'Save Zone Changes' : 'Create Zone'}
                        </AppButton>
                        {selectedZone && (
                            <AppButton
                                type="button"
                                variant="destructive"
                                className="w-full"
                                onClick={onCancelEdit}
                            >
                                Cancel Editing
                            </AppButton>
                        )}
                    </div>
                </form>
            </CardContent>
        </Card>
    );
}
