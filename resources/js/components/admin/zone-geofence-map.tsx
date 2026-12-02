import 'maplibre-gl/dist/maplibre-gl.css';
import {
    type GeoJSONSource,
    Map as MapLibreMap,
    Marker,
    NavigationControl,
    setWorkerUrl,
} from 'maplibre-gl';
import maplibreWorkerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url';
import { useEffect, useRef, useState } from 'react';
import {
    TerraDraw,
    TerraDrawCircleMode,
    TerraDrawPolygonMode,
    TerraDrawSelectMode,
} from 'terra-draw';
import { TerraDrawMapLibreGLAdapter } from 'terra-draw-maplibre-gl-adapter';
import { cn } from '@/lib/utils';

export type LatLngPair = [number, number];

export type MapZoneItem = {
    id: number;
    name: string;
    code: string;
    active: boolean;
    center_latitude: number;
    center_longitude: number;
    dispatch_radius_km: number;
    geometry?: LatLngPair[] | null;
};

export type GeofenceDrawMode = 'select' | 'polygon' | 'circle';

type ZoneGeofenceMapProps = {
    zones: MapZoneItem[];
    selectedZoneId: number | null;
    drawMode: GeofenceDrawMode;
    draftCenter: { lat: number; lng: number };
    draftRadiusKm: number;
    draftGeometry: LatLngPair[];
    onDrawModeChange: (mode: GeofenceDrawMode) => void;
    onCenterChange: (lat: number, lng: number) => void;
    onRadiusChange: (radiusKm: number) => void;
    onGeometryChange: (geometry: LatLngPair[]) => void;
    onSelectZone: (zoneId: number) => void;
    className?: string;
};

const BASEMAP_STYLE_URL =
    'https://basemaps.cartocdn.com/gl/voyager-gl-style/style.json';

if (typeof window !== 'undefined') {
    setWorkerUrl(maplibreWorkerUrl);
}

function resolveThemeHex(
    variable: string,
    fallback: `#${string}`,
): `#${string}` {
    if (typeof window === 'undefined') {
        return fallback;
    }

    const raw = getComputedStyle(document.documentElement)
        .getPropertyValue(variable)
        .trim();

    if (!raw) {
        return fallback;
    }

    if (/^#[0-9a-fA-F]{6}$/.test(raw)) {
        return raw as `#${string}`;
    }

    const canvas = document.createElement('canvas');
    canvas.width = 1;
    canvas.height = 1;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
        return fallback;
    }

    ctx.fillStyle = raw;
    ctx.fillRect(0, 0, 1, 1);
    const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
    const hex = `#${[r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('')}`;

    return /^#[0-9a-fA-F]{6}$/.test(hex) ? (hex as `#${string}`) : fallback;
}

function createCircleRing(
    lat: number,
    lng: number,
    radiusKm: number,
    steps = 48,
): Array<[number, number]> {
    const earthRadiusKm = 6371;
    const safeRadius = Math.max(0.1, Number.isFinite(radiusKm) ? radiusKm : 1);
    const latRad = (lat * Math.PI) / 180;
    const lngRad = (lng * Math.PI) / 180;
    const angularDistance = safeRadius / earthRadiusKm;
    const ring: Array<[number, number]> = [];

    for (let i = 0; i <= steps; i++) {
        const bearing = (i / steps) * 2 * Math.PI;
        const pointLatRad = Math.asin(
            Math.sin(latRad) * Math.cos(angularDistance) +
                Math.cos(latRad) *
                    Math.sin(angularDistance) *
                    Math.cos(bearing),
        );
        const pointLngRad =
            lngRad +
            Math.atan2(
                Math.sin(bearing) *
                    Math.sin(angularDistance) *
                    Math.cos(latRad),
                Math.cos(angularDistance) -
                    Math.sin(latRad) * Math.sin(pointLatRad),
            );

        ring.push([
            (pointLngRad * 180) / Math.PI,
            (pointLatRad * 180) / Math.PI,
        ]);
    }

    return ring;
}

function toClosedLngLatRing(geometry: LatLngPair[]): Array<[number, number]> {
    const ring = geometry.map(([lat, lng]) => [lng, lat] as [number, number]);

    if (ring.length > 0) {
        const [firstLng, firstLat] = ring[0];
        const [lastLng, lastLat] = ring[ring.length - 1];

        if (firstLng !== lastLng || firstLat !== lastLat) {
            ring.push([firstLng, firstLat]);
        }
    }

    return ring;
}

function haversineKm(
    lat1: number,
    lng1: number,
    lat2: number,
    lng2: number,
): number {
    const toRad = (deg: number) => (deg * Math.PI) / 180;
    const dLat = toRad(lat2 - lat1);
    const dLng = toRad(lng2 - lng1);
    const a =
        Math.sin(dLat / 2) ** 2 +
        Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;

    return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function roundCoord(value: number): number {
    return Number(value.toFixed(6));
}

function computePolygonCentroid(ring: Array<[number, number]>): {
    lat: number;
    lng: number;
} {
    const open =
        ring.length > 1 &&
        ring[0][0] === ring[ring.length - 1][0] &&
        ring[0][1] === ring[ring.length - 1][1]
            ? ring.slice(0, -1)
            : ring;

    if (open.length === 0) {
        return { lat: 27.7172, lng: 85.324 };
    }

    const sum = open.reduce(
        (acc, [lng, lat]) => ({ lng: acc.lng + lng, lat: acc.lat + lat }),
        { lng: 0, lat: 0 },
    );

    return {
        lat: roundCoord(sum.lat / open.length),
        lng: roundCoord(sum.lng / open.length),
    };
}

export function ZoneGeofenceMap({
    zones,
    selectedZoneId,
    drawMode,
    draftCenter,
    draftRadiusKm,
    draftGeometry,
    onDrawModeChange,
    onCenterChange,
    onRadiusChange,
    onGeometryChange,
    onSelectZone,
    className,
}: ZoneGeofenceMapProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const mapRef = useRef<MapLibreMap | null>(null);
    const drawRef = useRef<TerraDraw | null>(null);
    const centerMarkerRef = useRef<Marker | null>(null);
    const suppressSyncRef = useRef(false);
    const [mapReady, setMapReady] = useState(false);

    const latestRef = useRef({
        drawMode,
        onDrawModeChange,
        onCenterChange,
        onRadiusChange,
        onGeometryChange,
        onSelectZone,
    });
    latestRef.current = {
        drawMode,
        onDrawModeChange,
        onCenterChange,
        onRadiusChange,
        onGeometryChange,
        onSelectZone,
    };

    useEffect(() => {
        const container = containerRef.current;
        if (!container) {
            return;
        }

        const primaryHex = resolveThemeHex('--primary', '#ea580c');

        const map = new MapLibreMap({
            container,
            style: BASEMAP_STYLE_URL,
            center: [draftCenter.lng, draftCenter.lat],
            zoom: 10.5,
        });

        map.addControl(
            new NavigationControl({ showCompass: false }),
            'top-right',
        );

        const marker = new Marker({
            draggable: true,
            color: primaryHex,
        })
            .setLngLat([draftCenter.lng, draftCenter.lat])
            .addTo(map);

        marker.on('dragend', () => {
            const { lat, lng } = marker.getLngLat();
            latestRef.current.onCenterChange(roundCoord(lat), roundCoord(lng));
        });

        map.once('style.load', () => {
            map.addSource('configured-zones', {
                type: 'geojson',
                data: { type: 'FeatureCollection', features: [] },
            });

            map.addLayer({
                id: 'zones-fill',
                type: 'fill',
                source: 'configured-zones',
                paint: {
                    'fill-color': [
                        'case',
                        ['boolean', ['get', 'active'], true],
                        primaryHex,
                        '#64748b',
                    ],
                    'fill-opacity': 0.12,
                },
            });

            map.addLayer({
                id: 'zones-outline',
                type: 'line',
                source: 'configured-zones',
                paint: {
                    'line-color': [
                        'case',
                        ['boolean', ['get', 'active'], true],
                        primaryHex,
                        '#64748b',
                    ],
                    'line-width': 1.5,
                    'line-opacity': 0.75,
                },
            });

            map.addSource('draft-radius-zone', {
                type: 'geojson',
                data: { type: 'FeatureCollection', features: [] },
            });

            map.addLayer({
                id: 'draft-radius-fill',
                type: 'fill',
                source: 'draft-radius-zone',
                paint: {
                    'fill-color': primaryHex,
                    'fill-opacity': 0.18,
                },
            });

            map.addLayer({
                id: 'draft-radius-outline',
                type: 'line',
                source: 'draft-radius-zone',
                paint: {
                    'line-color': primaryHex,
                    'line-width': 2,
                    'line-dasharray': [2, 1.5],
                },
            });

            const draw = new TerraDraw({
                adapter: new TerraDrawMapLibreGLAdapter({ map }),
                modes: [
                    new TerraDrawSelectMode({
                        flags: {
                            polygon: {
                                feature: {
                                    draggable: true,
                                    coordinates: {
                                        midpoints: true,
                                        draggable: true,
                                        deletable: true,
                                    },
                                },
                            },
                            circle: {
                                feature: {
                                    draggable: true,
                                    coordinates: {
                                        draggable: true,
                                        resizable: 'center',
                                    },
                                },
                            },
                        },
                    }),
                    new TerraDrawPolygonMode({
                        styles: {
                            fillColor: primaryHex,
                            fillOpacity: 0.22,
                            outlineColor: primaryHex,
                            outlineWidth: 2.5,
                            closingPointColor: primaryHex,
                            closingPointOutlineColor: '#ffffff',
                            closingPointOutlineWidth: 2,
                        },
                    }),
                    new TerraDrawCircleMode({
                        styles: {
                            fillColor: primaryHex,
                            fillOpacity: 0.22,
                            outlineColor: primaryHex,
                            outlineWidth: 2.5,
                        },
                    }),
                ],
            });

            draw.on('ready', () => {
                draw.setMode(latestRef.current.drawMode);
                setMapReady(true);
            });

            draw.start();

            const syncLatestDrawnFeature = () => {
                if (suppressSyncRef.current) {
                    return;
                }

                const snapshot = draw.getSnapshot();
                const latest = snapshot[snapshot.length - 1];

                if (!latest || latest.geometry.type !== 'Polygon') {
                    return;
                }

                const ring = latest.geometry.coordinates[0] as Array<
                    [number, number]
                >;
                if (!ring || ring.length < 4) {
                    return;
                }

                const centroid = computePolygonCentroid(ring);
                const featureMode = latest.properties?.mode;

                if (featureMode === 'circle') {
                    const edge = ring[0];
                    const radius = Math.max(
                        0.5,
                        Math.min(
                            100,
                            Number(
                                haversineKm(
                                    centroid.lat,
                                    centroid.lng,
                                    edge[1],
                                    edge[0],
                                ).toFixed(1),
                            ),
                        ),
                    );
                    latestRef.current.onCenterChange(
                        centroid.lat,
                        centroid.lng,
                    );
                    latestRef.current.onRadiusChange(radius);
                    latestRef.current.onGeometryChange([]);
                    return;
                }

                const openRing = ring
                    .slice(0, -1)
                    .map(
                        ([lng, lat]) =>
                            [roundCoord(lat), roundCoord(lng)] as LatLngPair,
                    );

                latestRef.current.onCenterChange(centroid.lat, centroid.lng);
                latestRef.current.onGeometryChange(openRing);
            };

            draw.on('finish', (id) => {
                const snapshot = draw.getSnapshot();
                const others = snapshot.filter((f) => f.id !== id);
                if (others.length > 0) {
                    suppressSyncRef.current = true;
                    draw.removeFeatures(
                        others
                            .map((f) => f.id)
                            .filter(
                                (fid): fid is string | number => fid != null,
                            ),
                    );
                    suppressSyncRef.current = false;
                }

                syncLatestDrawnFeature();
                draw.setMode('select');
                latestRef.current.onDrawModeChange('select');
            });

            draw.on('change', (_ids, type) => {
                if (type === 'update' || type === 'delete') {
                    syncLatestDrawnFeature();
                }
            });

            map.on('click', (e) => {
                if (latestRef.current.drawMode !== 'select') {
                    return;
                }

                if (map.getLayer('zones-fill')) {
                    const hits = map.queryRenderedFeatures(e.point, {
                        layers: ['zones-fill'],
                    });
                    const hitId = hits[0]?.properties?.id;
                    if (typeof hitId === 'number') {
                        latestRef.current.onSelectZone(hitId);
                    }
                }
            });

            map.on('mouseenter', 'zones-fill', () => {
                if (latestRef.current.drawMode === 'select') {
                    map.getCanvas().style.cursor = 'pointer';
                }
            });

            map.on('mouseleave', 'zones-fill', () => {
                if (latestRef.current.drawMode === 'select') {
                    map.getCanvas().style.cursor = '';
                }
            });

            drawRef.current = draw;
        });

        mapRef.current = map;
        centerMarkerRef.current = marker;

        return () => {
            drawRef.current?.stop();
            drawRef.current = null;
            marker.remove();
            map.remove();
            mapRef.current = null;
            centerMarkerRef.current = null;
            setMapReady(false);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    useEffect(() => {
        const draw = drawRef.current;
        if (!draw || !mapReady) {
            return;
        }

        draw.setMode(drawMode);
    }, [drawMode, mapReady]);

    useEffect(() => {
        const marker = centerMarkerRef.current;
        if (!marker) {
            return;
        }

        if (
            Number.isFinite(draftCenter.lat) &&
            Number.isFinite(draftCenter.lng)
        ) {
            marker.setLngLat([draftCenter.lng, draftCenter.lat]);
        }
    }, [draftCenter.lat, draftCenter.lng]);

    useEffect(() => {
        const draw = drawRef.current;
        if (!draw || !mapReady) {
            return;
        }

        if (drawMode !== 'select') {
            return;
        }

        suppressSyncRef.current = true;
        draw.clear();

        if (draftGeometry.length >= 3) {
            draw.addFeatures([
                {
                    type: 'Feature',
                    geometry: {
                        type: 'Polygon',
                        coordinates: [toClosedLngLatRing(draftGeometry)],
                    },
                    properties: {
                        mode: 'polygon',
                    },
                },
            ]);
        }
        suppressSyncRef.current = false;
    }, [mapReady, selectedZoneId, drawMode, draftGeometry.length === 0]);

    useEffect(() => {
        const map = mapRef.current;
        if (!map || !mapReady) {
            return;
        }

        const zonesSource = map.getSource('configured-zones') as
            | GeoJSONSource
            | undefined;

        if (zonesSource) {
            const features: GeoJSON.Feature<GeoJSON.Polygon>[] = zones
                .filter((z) => z.id !== selectedZoneId)
                .map((zone) => {
                    const ring =
                        zone.geometry && zone.geometry.length >= 3
                            ? toClosedLngLatRing(zone.geometry)
                            : createCircleRing(
                                  zone.center_latitude,
                                  zone.center_longitude,
                                  zone.dispatch_radius_km,
                              );

                    return {
                        type: 'Feature',
                        properties: {
                            id: zone.id,
                            name: zone.name,
                            active: zone.active,
                        },
                        geometry: {
                            type: 'Polygon',
                            coordinates: [ring],
                        },
                    };
                });

            void zonesSource.setData({
                type: 'FeatureCollection',
                features,
            });
        }

        const draftRadiusSource = map.getSource('draft-radius-zone') as
            | GeoJSONSource
            | undefined;

        if (draftRadiusSource) {
            const showRadiusRing =
                drawMode === 'select' &&
                draftGeometry.length < 3 &&
                Number.isFinite(draftCenter.lat) &&
                Number.isFinite(draftCenter.lng);

            void draftRadiusSource.setData({
                type: 'FeatureCollection',
                features: showRadiusRing
                    ? [
                          {
                              type: 'Feature',
                              properties: {},
                              geometry: {
                                  type: 'Polygon',
                                  coordinates: [
                                      createCircleRing(
                                          draftCenter.lat,
                                          draftCenter.lng,
                                          draftRadiusKm,
                                      ),
                                  ],
                              },
                          },
                      ]
                    : [],
            });
        }
    }, [
        mapReady,
        zones,
        selectedZoneId,
        drawMode,
        draftCenter.lat,
        draftCenter.lng,
        draftRadiusKm,
        draftGeometry.length,
    ]);

    useEffect(() => {
        const map = mapRef.current;
        if (!map || !mapReady || selectedZoneId === null) {
            return;
        }

        const zone = zones.find((z) => z.id === selectedZoneId);
        if (!zone) {
            return;
        }

        map.flyTo({
            center: [zone.center_longitude, zone.center_latitude],
            zoom: 11,
            duration: 500,
        });
    }, [mapReady, selectedZoneId, zones]);

    return (
        <div
            ref={containerRef}
            className={cn(
                'h-[420px] w-full overflow-hidden rounded-[10px] border border-border bg-secondary/40',
                className,
            )}
        />
    );
}
