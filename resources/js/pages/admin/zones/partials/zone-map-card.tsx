import {
    CircleDot,
    MapPin,
    MousePointer2,
    Pentagon,
    Plus,
    Trash2,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import {
    type GeofenceDrawMode,
    type LatLngPair,
    ZoneGeofenceMap,
} from '@/components/admin/zone-geofence-map';
import { AppButton } from '@/components/app-button';
import InputError from '@/components/input-error';
import { Badge } from '@/components/ui/badge';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import type { ZoneItem } from './zone-form';

type ZoneMapCardProps = {
    zones: ZoneItem[];
    selectedZone: ZoneItem | null;
    drawMode: GeofenceDrawMode;
    draftCenter: { lat: number; lng: number };
    draftRadiusKm: number;
    draftGeometry: LatLngPair[];
    geometryError?: string;
    onDrawModeChange: (mode: GeofenceDrawMode) => void;
    onCenterChange: (lat: number, lng: number) => void;
    onRadiusChange: (radiusKm: number) => void;
    onGeometryChange: (geometry: LatLngPair[]) => void;
    onClearPolygon: () => void;
    onSelectZone: (zoneId: number) => void;
    onStartCreate: () => void;
};

export function ZoneMapCard({
    zones,
    selectedZone,
    drawMode,
    draftCenter,
    draftRadiusKm,
    draftGeometry,
    geometryError,
    onDrawModeChange,
    onCenterChange,
    onRadiusChange,
    onGeometryChange,
    onClearPolygon,
    onSelectZone,
    onStartCreate,
}: ZoneMapCardProps) {
    const { t } = useTranslation('admin');
    return (
        <Card className="lg:col-span-8">
            <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-1">
                    <CardTitle className="flex items-center gap-2">
                        <MapPin className="size-4 text-primary" />
                        <span>{t('zones.map.title')}</span>
                        <Badge variant="secondary">
                            {selectedZone
                                ? t('zones.map.editing', {
                                      code: selectedZone.code,
                                  })
                                : t('zones.map.new_zone')}
                        </Badge>
                    </CardTitle>
                    <CardDescription>
                        {drawMode === 'polygon'
                            ? t('zones.map.desc_polygon')
                            : drawMode === 'circle'
                              ? t('zones.map.desc_circle')
                              : t('zones.map.desc_select')}
                    </CardDescription>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    <AppButton
                        type="button"
                        size="sm"
                        variant={drawMode === 'select' ? 'default' : 'outline'}
                        icon={<MousePointer2 />}
                        onClick={() => onDrawModeChange('select')}
                    >
                        {t('zones.map.btn_select')}
                    </AppButton>
                    <AppButton
                        type="button"
                        size="sm"
                        variant={drawMode === 'circle' ? 'default' : 'outline'}
                        icon={<CircleDot />}
                        onClick={() => onDrawModeChange('circle')}
                    >
                        {t('zones.map.btn_circle')}
                    </AppButton>
                    <AppButton
                        type="button"
                        size="sm"
                        variant={drawMode === 'polygon' ? 'default' : 'outline'}
                        icon={<Pentagon />}
                        onClick={() => onDrawModeChange('polygon')}
                    >
                        {t('zones.map.btn_polygon')}
                        {draftGeometry.length > 0 &&
                            ` (${draftGeometry.length})`}
                    </AppButton>
                    {draftGeometry.length > 0 && (
                        <AppButton
                            type="button"
                            size="sm"
                            variant="outline"
                            icon={<Trash2 />}
                            onClick={onClearPolygon}
                        >
                            {t('zones.map.btn_clear')}
                        </AppButton>
                    )}
                    {selectedZone && (
                        <AppButton
                            type="button"
                            size="sm"
                            variant="secondary"
                            icon={<Plus />}
                            onClick={onStartCreate}
                        >
                            {t('zones.map.btn_new')}
                        </AppButton>
                    )}
                </div>
            </CardHeader>
            <CardContent className="space-y-2">
                <ZoneGeofenceMap
                    zones={zones}
                    selectedZoneId={selectedZone?.id ?? null}
                    drawMode={drawMode}
                    draftCenter={draftCenter}
                    draftRadiusKm={draftRadiusKm}
                    draftGeometry={draftGeometry}
                    onDrawModeChange={onDrawModeChange}
                    onCenterChange={onCenterChange}
                    onRadiusChange={onRadiusChange}
                    onGeometryChange={onGeometryChange}
                    onSelectZone={onSelectZone}
                    className="h-[520px]"
                />
                <InputError message={geometryError} />
            </CardContent>
        </Card>
    );
}
