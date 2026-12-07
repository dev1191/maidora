import { Head, Link } from '@inertiajs/react';
import { type CSSProperties, useState } from 'react';
import {
    type LatLngPair,
    ZoneGeofenceMap,
} from '@/components/admin/zone-geofence-map';

type ZoneItem = {
    id: number;
    name: string;
    code: string;
    center_latitude: number;
    center_longitude: number;
    dispatch_radius_km: number;
    geometry?: LatLngPair[] | null;
    timezone: string;
};

const NOOP = () => {};

export default function Areas({ zones }: { zones: ZoneItem[] }) {
    const [selectedZoneId, setSelectedZoneId] = useState<number | null>(
        zones[0]?.id ?? null,
    );

    const selectedZone =
        zones.find((z) => z.id === selectedZoneId) ?? zones[0] ?? null;

    const mapZones = zones.map((zone) => ({
        ...zone,
        active: true,
        center_latitude: Number(zone.center_latitude),
        center_longitude: Number(zone.center_longitude),
        dispatch_radius_km: Number(zone.dispatch_radius_km),
    }));

    return (
        <>
            <Head title="Areas We Serve" />

            <div className="mx-auto max-w-[1440px] space-y-16 px-4 py-12 sm:px-6 lg:px-12 lg:py-16">
                <section className="grid gap-10 lg:grid-cols-12 lg:items-center">
                    <div className="min-w-0 space-y-6 lg:col-span-5">
                        <h1
                            className="hm-enter text-[clamp(2.25rem,3.6vw,3.5rem)] leading-[1.05] font-bold tracking-tight [overflow-wrap:break-word] text-foreground"
                            style={{ '--i': 0 } as CSSProperties}
                        >
                            Areas We Serve
                        </h1>
                        <p
                            className="hm-enter max-w-[46ch] text-base leading-relaxed text-muted-foreground sm:text-lg"
                            style={{ '--i': 1 } as CSSProperties}
                        >
                            We launch in focused zones to ensure fast arrival
                            times and dependable worker availability.
                        </p>

                        <div className="flex flex-wrap items-center gap-3 pt-1">
                            <Link
                                href="/services"
                                className="inline-flex h-11 items-center justify-center rounded-[10px] bg-primary px-6 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                            >
                                Explore services
                            </Link>
                            {selectedZone && (
                                <span className="num inline-flex h-11 items-center rounded-[10px] border border-border bg-secondary/60 px-4 text-xs font-medium text-foreground">
                                    {zones.length} active{' '}
                                    {zones.length === 1 ? 'zone' : 'zones'}
                                </span>
                            )}
                        </div>
                    </div>

                    <div className="min-w-0 lg:col-span-7">
                        {zones.length === 0 ? (
                            <div className="rounded-[12px] border border-border bg-secondary/40 p-12 text-center text-sm text-muted-foreground">
                                Active service zones will be announced soon.
                            </div>
                        ) : (
                            <div className="overflow-hidden rounded-[12px] border border-border bg-card">
                                <ZoneGeofenceMap
                                    zones={mapZones}
                                    selectedZoneId={selectedZoneId}
                                    drawMode="select"
                                    draftCenter={{
                                        lat: Number(
                                            selectedZone?.center_latitude ??
                                                27.7172,
                                        ),
                                        lng: Number(
                                            selectedZone?.center_longitude ??
                                                85.324,
                                        ),
                                    }}
                                    draftRadiusKm={Number(
                                        selectedZone?.dispatch_radius_km ?? 3,
                                    )}
                                    draftGeometry={selectedZone?.geometry ?? []}
                                    onDrawModeChange={NOOP}
                                    onCenterChange={NOOP}
                                    onRadiusChange={NOOP}
                                    onGeometryChange={NOOP}
                                    onSelectZone={setSelectedZoneId}
                                />
                            </div>
                        )}
                    </div>
                </section>

                {zones.length > 0 && (
                    <section aria-label="Service zones directory">
                        <div className="ruled">
                            {zones.map((zone, index) => {
                                const isSelected = zone.id === selectedZoneId;

                                return (
                                    <button
                                        key={zone.id}
                                        type="button"
                                        aria-pressed={isSelected}
                                        onClick={() =>
                                            setSelectedZoneId(zone.id)
                                        }
                                        data-reveal=""
                                        style={
                                            { '--i': index } as CSSProperties
                                        }
                                        className={`grid w-full gap-3 border-l-2 px-4 py-6 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary sm:grid-cols-12 sm:items-center ${
                                            isSelected
                                                ? 'border-l-primary bg-secondary/50'
                                                : 'border-l-transparent hover:bg-secondary/30'
                                        }`}
                                    >
                                        <h2 className="text-xl font-bold text-foreground sm:col-span-5">
                                            {zone.name}
                                        </h2>
                                        <span className="num text-sm text-muted-foreground sm:col-span-3">
                                            Code {zone.code}
                                        </span>
                                        <span className="num text-sm font-medium text-foreground sm:col-span-2">
                                            {zone.dispatch_radius_km} km radius
                                        </span>
                                        <span className="text-sm text-muted-foreground sm:col-span-2 sm:text-right">
                                            {zone.timezone}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>
                    </section>
                )}
            </div>
        </>
    );
}
