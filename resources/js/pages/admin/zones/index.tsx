import { Head, useForm } from '@inertiajs/react';
import { useState } from 'react';
import i18n from '@/i18n';
import { useTranslation } from 'react-i18next';
import type {
    GeofenceDrawMode,
    LatLngPair,
} from '@/components/admin/zone-geofence-map';
import { Badge } from '@/components/ui/badge';
import { dashboard } from '@/routes/admin';
import { index, store, update } from '@/routes/admin/zones';
import {
    DEFAULT_ZONE_FORM_VALUES,
    type ZoneFormState,
    ZoneFormPartial,
    type ZoneItem,
} from './partials/zone-form';
import { ZoneListPartial } from './partials/zone-list';
import { ZoneMapCard } from './partials/zone-map-card';

export default function ZonesIndex({
    zones,
    timezones = [],
}: {
    zones: ZoneItem[];
    timezones?: string[];
}) {
    const { t } = useTranslation('admin');
    const [selectedZoneId, setSelectedZoneId] = useState<number | null>(null);
    const [drawMode, setDrawMode] = useState<GeofenceDrawMode>('select');
    const [geometryWarning, setGeometryWarning] = useState<string | undefined>(
        undefined,
    );

    const form = useForm<ZoneFormState>(DEFAULT_ZONE_FORM_VALUES);

    const selectedZone =
        selectedZoneId !== null
            ? (zones.find((z) => z.id === selectedZoneId) ?? null)
            : null;

    const draftLat = Number.parseFloat(form.data.center_latitude);
    const draftLng = Number.parseFloat(form.data.center_longitude);
    const draftRadiusKm = Number.parseFloat(form.data.dispatch_radius_km) || 6;
    const draftGeometry = form.data.geometry ?? [];

    function startCreateMode() {
        setSelectedZoneId(null);
        setDrawMode('select');
        setGeometryWarning(undefined);
        form.setData(DEFAULT_ZONE_FORM_VALUES);
        form.clearErrors();
    }

    function selectZoneForEdit(zoneId: number) {
        const zone = zones.find((z) => z.id === zoneId);
        if (!zone) {
            return;
        }

        const hasPolygon =
            Array.isArray(zone.geometry) && zone.geometry.length >= 3;

        setSelectedZoneId(zone.id);
        setDrawMode('select');
        setGeometryWarning(undefined);
        form.setData({
            name: zone.name,
            code: zone.code,
            center_latitude: String(zone.center_latitude),
            center_longitude: String(zone.center_longitude),
            dispatch_radius_km: String(zone.dispatch_radius_km),
            geometry: hasPolygon ? zone.geometry : null,
            timezone: zone.timezone,
            active: zone.active,
        });
        form.clearErrors();
    }

    function handleCenterChange(lat: number, lng: number) {
        form.setData((prev) => ({
            ...prev,
            center_latitude: String(lat),
            center_longitude: String(lng),
        }));
    }

    function handleRadiusChange(radiusKm: number) {
        form.setData('dispatch_radius_km', String(radiusKm));
    }

    function handleGeometryChange(nextGeometry: LatLngPair[]) {
        setGeometryWarning(undefined);
        form.setData('geometry', nextGeometry.length > 0 ? nextGeometry : null);
    }

    function handleClearPolygon() {
        setGeometryWarning(undefined);
        form.setData('geometry', null);
        setDrawMode('select');
    }

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if (draftGeometry.length > 0 && draftGeometry.length < 3) {
            setGeometryWarning(t('zones.geometry_warning'));
            return;
        }

        setGeometryWarning(undefined);

        if (selectedZone) {
            form.put(update.url(selectedZone.id), {
                preserveScroll: true,
            });
            return;
        }

        form.post(store().url, {
            preserveScroll: true,
            onSuccess: () => startCreateMode(),
        });
    }

    const activeCount = zones.filter((z) => z.active).length;
    const polygonCount = zones.filter(
        (z) => Array.isArray(z.geometry) && z.geometry.length >= 3,
    ).length;

    return (
        <>
            <Head title={t('zones.title')} />

            <div className="max-w-8xl mx-auto flex w-full flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
                    <div className="space-y-1">
                        <h1 className="text-2xl font-semibold tracking-tight">
                            {t('zones.title')}
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            {t('zones.subtitle')}
                        </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                        <Badge variant="secondary">
                            {t('zones.total_zones', { count: zones.length })}
                        </Badge>
                        <Badge variant="outline">
                            {t('zones.active_count', { count: activeCount })}
                        </Badge>
                        <Badge variant="outline">
                            {t('zones.polygon_count', { count: polygonCount })}
                        </Badge>
                    </div>
                </div>

                <div className="grid items-start gap-6 lg:grid-cols-12">
                    <ZoneMapCard
                        zones={zones}
                        selectedZone={selectedZone}
                        drawMode={drawMode}
                        draftCenter={{
                            lat: Number.isFinite(draftLat) ? draftLat : 27.7172,
                            lng: Number.isFinite(draftLng) ? draftLng : 85.324,
                        }}
                        draftRadiusKm={draftRadiusKm}
                        draftGeometry={draftGeometry}
                        geometryError={geometryWarning ?? form.errors.geometry}
                        onDrawModeChange={setDrawMode}
                        onCenterChange={handleCenterChange}
                        onRadiusChange={handleRadiusChange}
                        onGeometryChange={handleGeometryChange}
                        onClearPolygon={handleClearPolygon}
                        onSelectZone={selectZoneForEdit}
                        onStartCreate={startCreateMode}
                    />

                    <ZoneFormPartial
                        form={form}
                        selectedZone={selectedZone}
                        timezones={timezones}
                        draftRadiusKm={draftRadiusKm}
                        draftGeometryCount={draftGeometry.length}
                        onRadiusChange={handleRadiusChange}
                        onSubmit={handleSubmit}
                        onCancelEdit={startCreateMode}
                    />
                </div>

                <ZoneListPartial
                    zones={zones}
                    selectedZoneId={selectedZoneId}
                    onSelectZone={selectZoneForEdit}
                />
            </div>
        </>
    );
}

ZonesIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: i18n.t('zones.title'), href: index() },
    ],
};
