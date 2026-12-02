import { router } from '@inertiajs/react';
import { StatusBadge } from '@/components/admin/status-badge';
import { AppButton } from '@/components/app-button';
import { Badge } from '@/components/ui/badge';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { update } from '@/routes/admin/zones';
import type { ZoneItem } from './zone-form';

type ZoneListPartialProps = {
    zones: ZoneItem[];
    selectedZoneId: number | null;
    onSelectZone: (zoneId: number) => void;
};

export function ZoneListPartial({
    zones,
    selectedZoneId,
    onSelectZone,
}: ZoneListPartialProps) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Configured Zones</CardTitle>
                <CardDescription>
                    Select a zone to inspect or adjust its geofence on the map.
                </CardDescription>
            </CardHeader>
            <CardContent className="divide-y divide-border">
                {zones.length === 0 ? (
                    <div className="py-10 text-center text-sm text-muted-foreground">
                        No service zones configured yet. Place a center pin on
                        the map and create your first zone.
                    </div>
                ) : (
                    zones.map((zone) => {
                        const isSelected = zone.id === selectedZoneId;
                        const hasPolygon =
                            Array.isArray(zone.geometry) &&
                            zone.geometry.length >= 3;

                        return (
                            <div
                                key={zone.id}
                                className={`flex flex-wrap items-center justify-between gap-4 py-3.5 text-sm first:pt-0 last:pb-0 ${
                                    isSelected
                                        ? 'rounded-lg bg-secondary/50 px-3'
                                        : ''
                                }`}
                            >
                                <div className="min-w-0 space-y-1">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <span className="font-semibold">
                                            {zone.name}
                                        </span>
                                        <Badge variant="outline">
                                            {zone.code}
                                        </Badge>
                                        <Badge variant="secondary">
                                            {hasPolygon
                                                ? `Polygon (${zone.geometry?.length} pts)`
                                                : `${zone.dispatch_radius_km} km`}
                                        </Badge>
                                        <StatusBadge
                                            status={
                                                zone.active
                                                    ? 'active'
                                                    : 'offline'
                                            }
                                        />
                                    </div>
                                    <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground tabular-nums">
                                        <span>
                                            {zone.center_latitude},{' '}
                                            {zone.center_longitude}
                                        </span>
                                        <span>{zone.timezone}</span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <AppButton
                                        type="button"
                                        size="sm"
                                        variant={
                                            isSelected ? 'default' : 'outline'
                                        }
                                        onClick={() => onSelectZone(zone.id)}
                                    >
                                        {isSelected ? 'Editing' : 'Edit on Map'}
                                    </AppButton>
                                    <AppButton
                                        type="button"
                                        size="sm"
                                        variant="destructive"
                                        onClick={() =>
                                            router.put(
                                                update.url(zone.id),
                                                {
                                                    name: zone.name,
                                                    code: zone.code,
                                                    center_latitude:
                                                        zone.center_latitude,
                                                    center_longitude:
                                                        zone.center_longitude,
                                                    dispatch_radius_km:
                                                        zone.dispatch_radius_km,
                                                    geometry:
                                                        zone.geometry ?? null,
                                                    timezone: zone.timezone,
                                                    active: !zone.active,
                                                },
                                                { preserveScroll: true },
                                            )
                                        }
                                    >
                                        {zone.active ? 'Disable' : 'Enable'}
                                    </AppButton>
                                </div>
                            </div>
                        );
                    })
                )}
            </CardContent>
        </Card>
    );
}
