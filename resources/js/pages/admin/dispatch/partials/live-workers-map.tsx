import {
    Map as MapLibreMap,
    Marker,
    NavigationControl,
    Popup,
    setWorkerUrl,
} from 'maplibre-gl';
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url';
import 'maplibre-gl/dist/maplibre-gl.css';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AppSelect } from '@/components/app-select';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Skeleton } from '@/components/ui/skeleton';
import { show as workerShow } from '@/routes/admin/workers';
import type { OnlineWorker } from './types';

setWorkerUrl(workerUrl);

const DEFAULT_CENTER: [number, number] = [77.045744, 28.63256];

function getMarkerImage(worker: OnlineWorker): string {
    if (worker.is_stale) {
        return '/images/marker-stale.svg';
    }
    if (worker.availability_status === 'online') {
        return '/images/marker-online.svg';
    }
    if (worker.availability_status === 'busy') {
        return '/images/marker-busy.svg';
    }
    return '/images/marker-offline.svg';
}

function getStatusLabel(worker: OnlineWorker, t: any): string {
    if (worker.is_stale) {
        return t('dispatch.map.stale_gps_short');
    }
    return worker.availability_status;
}

function markerLabel(worker: OnlineWorker, t: any): string {
    return `${worker.display_name} (${getStatusLabel(worker, t)})`;
}

function createMarkerElement(worker: OnlineWorker, t: any): HTMLButtonElement {
    const button = document.createElement('button');
    button.type = 'button';
    button.className =
        'block cursor-pointer border-0 bg-transparent p-0 leading-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring';
    button.setAttribute('aria-label', markerLabel(worker, t));

    const img = document.createElement('img');
    img.src = getMarkerImage(worker);
    img.alt = '';
    img.className = 'block h-11 w-9';
    img.style.opacity = worker.is_stale ? '0.85' : '1';
    button.append(img);

    return button;
}

function buildPopupContent(worker: OnlineWorker, t: any): HTMLDivElement {
    const popupContent = document.createElement('div');
    popupContent.className =
        'min-w-[170px] text-xs leading-relaxed text-foreground';

    const name = document.createElement('div');
    name.className = 'font-semibold';
    name.textContent = worker.display_name;
    popupContent.append(name);

    const code = document.createElement('div');
    code.className = 'text-muted-foreground tabular-nums';
    code.textContent = worker.worker_code;
    popupContent.append(code);

    const status = document.createElement('div');
    status.className = 'mt-1 capitalize';
    status.textContent = `${t('dispatch.map.status', {
        status: getStatusLabel(worker, t),
    })}`;
    popupContent.append(status);

    if (worker.home_zone_name) {
        const zone = document.createElement('div');
        zone.textContent = `${t('dispatch.map.zone', {
            zone: worker.home_zone_name,
        })}`;
        popupContent.append(zone);
    }

    if (worker.location_updated_at) {
        const ping = document.createElement('div');
        ping.className = 'mt-0.5 text-muted-foreground tabular-nums';
        ping.textContent = `${t('dispatch.map.last_ping', {
            time: worker.location_updated_at,
        })}`;
        popupContent.append(ping);
    }

    const profileLink = document.createElement('a');
    profileLink.href = workerShow(worker.id).url;
    profileLink.className =
        'mt-1.5 inline-block font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';
    profileLink.textContent = t('dispatch.map.view_worker');
    popupContent.append(profileLink);

    return popupContent;
}

export function LiveWorkersMap({
    workers,
    loading = false,
}: {
    workers: OnlineWorker[];
    loading?: boolean;
}) {
    const { t } = useTranslation('admin');
    const containerRef = useRef<HTMLDivElement | null>(null);
    const mapRef = useRef<MapLibreMap | null>(null);
    const markersRef = useRef<Map<number, Marker>>(new Map());
    const fittedIdsRef = useRef('');
    const [statusFilter, setStatusFilter] = useState('all');

    const filteredWorkers = useMemo(() => {
        return workers.filter((w) => {
            if (statusFilter === 'stale') {
                return Boolean(w.is_stale);
            }
            if (statusFilter !== 'all') {
                return w.availability_status === statusFilter;
            }
            return true;
        });
    }, [workers, statusFilter]);

    const plottedWorkers = useMemo(
        () =>
            filteredWorkers.filter(
                (w) =>
                    w.current_latitude !== null && w.current_longitude !== null,
            ),
        [filteredWorkers],
    );

    const onlineWithoutGpsCount = useMemo(
        () =>
            workers.filter(
                (w) =>
                    (w.availability_status === 'online' ||
                        w.availability_status === 'busy') &&
                    (w.current_latitude === null ||
                        w.current_longitude === null),
            ).length,
        [workers],
    );

    useEffect(() => {
        if (!containerRef.current || mapRef.current) {
            return;
        }

        const map = new MapLibreMap({
            container: containerRef.current,
            style: {
                version: 8,
                sources: {
                    osm: {
                        type: 'raster',
                        tiles: [
                            'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
                        ],
                        tileSize: 256,
                        attribution: '© OpenStreetMap contributors',
                    },
                },
                layers: [
                    {
                        id: 'osm-tiles',
                        type: 'raster',
                        source: 'osm',
                    },
                ],
            },
            center: DEFAULT_CENTER,
            zoom: 12,
        });

        map.addControl(new NavigationControl(), 'top-right');

        let fellBackToOsm = false;
        map.on('error', () => {
            if (fellBackToOsm) {
                return;
            }
            const source = map.getSource('osm') as
                | { setTiles?: (tiles: string[]) => void }
                | undefined;
            if (source?.setTiles) {
                fellBackToOsm = true;
                source.setTiles([
                    'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
                ]);
            }
        });

        mapRef.current = map;

        // Centre on the operator's location (with permission) until
        // worker bounds take over; denied/unavailable keeps DEFAULT_CENTER.
        if (typeof navigator !== 'undefined' && navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    if (!fittedIdsRef.current) {
                        mapRef.current?.setCenter([
                            position.coords.longitude,
                            position.coords.latitude,
                        ]);
                    }
                },
                () => {
                    // Keep DEFAULT_CENTER when permission is denied.
                },
                { enableHighAccuracy: false, timeout: 8000 },
            );
        }

        const currentMarkers = markersRef.current;

        return () => {
            currentMarkers.forEach((m) => m.remove());
            currentMarkers.clear();
            map.remove();
            mapRef.current = null;
        };
    }, []);

    useEffect(() => {
        const map = mapRef.current;
        if (!map) {
            return;
        }

        const markers = markersRef.current;
        const activeIds = new Set<number>();

        plottedWorkers.forEach((worker) => {
            const lat = worker.current_latitude!;
            const lng = worker.current_longitude!;
            activeIds.add(worker.id);

            const existing = markers.get(worker.id);
            if (existing) {
                existing.setLngLat([lng, lat]);
                existing.setPopup(
                    new Popup({ offset: 20 }).setDOMContent(
                        buildPopupContent(worker, t),
                    ),
                );

                const element = existing.getElement();
                element.setAttribute('aria-label', markerLabel(worker, t));

                const image = element.querySelector('img');
                if (image) {
                    const src = getMarkerImage(worker);
                    if (!image.src.endsWith(src)) {
                        image.src = src;
                    }
                    image.style.opacity = worker.is_stale ? '0.85' : '1';
                }

                return;
            }

            const popup = new Popup({ offset: 20 }).setDOMContent(
                buildPopupContent(worker, t),
            );

            const marker = new Marker({
                element: createMarkerElement(worker, t),
            })
                .setLngLat([lng, lat])
                .setPopup(popup)
                .addTo(map);

            markers.set(worker.id, marker);
        });

        markers.forEach((marker, id) => {
            if (!activeIds.has(id)) {
                marker.remove();
                markers.delete(id);
            }
        });

        const plottedKey = plottedWorkers
            .map((plottedWorker) => plottedWorker.id)
            .sort((a, b) => a - b)
            .join(',');

        if (plottedKey && fittedIdsRef.current !== plottedKey) {
            fittedIdsRef.current = plottedKey;

            if (plottedWorkers.length === 1) {
                map.setCenter([
                    plottedWorkers[0].current_longitude!,
                    plottedWorkers[0].current_latitude!,
                ]);
                map.setZoom(14);
            } else {
                let minLng = Infinity;
                let minLat = Infinity;
                let maxLng = -Infinity;
                let maxLat = -Infinity;

                for (const plottedWorker of plottedWorkers) {
                    minLng = Math.min(minLng, plottedWorker.current_longitude!);
                    minLat = Math.min(minLat, plottedWorker.current_latitude!);
                    maxLng = Math.max(maxLng, plottedWorker.current_longitude!);
                    maxLat = Math.max(maxLat, plottedWorker.current_latitude!);
                }

                map.fitBounds(
                    [
                        [minLng, minLat],
                        [maxLng, maxLat],
                    ],
                    { padding: 48, maxZoom: 14 },
                );
            }
        }
    }, [plottedWorkers]);

    return (
        <Card>
            <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-3 pb-3">
                <div className="flex flex-wrap items-center gap-2">
                    <CardTitle className="text-base">
                        {t('dispatch.map.title')}
                    </CardTitle>
                    <Badge variant="secondary" className="tabular-nums">
                        {t('dispatch.map.pinned', {
                            count: plottedWorkers.length,
                        })}
                    </Badge>
                    {onlineWithoutGpsCount > 0 && (
                        <Badge variant="warning" className="tabular-nums">
                            {t('dispatch.map.online_without_gps', {
                                count: onlineWithoutGpsCount,
                            })}
                        </Badge>
                    )}
                </div>
                <div className="flex items-center gap-2">
                    <Label htmlFor="map-worker-status-filter">
                        {t('dispatch.map.worker_status')}
                    </Label>
                    <AppSelect
                        id="map-worker-status-filter"
                        containerClassName="w-40"
                        className="h-9"
                        value={statusFilter}
                        onValueChange={setStatusFilter}
                        options={[
                            {
                                value: 'all',
                                label: t('dispatch.map.all_workers'),
                            },
                            {
                                value: 'online',
                                label: t('dispatch.map.online_idle'),
                            },
                            { value: 'busy', label: t('dispatch.map.busy') },
                            {
                                value: 'stale',
                                label: t('dispatch.map.stale_gps'),
                            },
                        ]}
                    />
                </div>
            </CardHeader>
            <CardContent className="space-y-3">
                <div className="relative">
                    <div
                        ref={containerRef}
                        className="h-[460px] w-full overflow-hidden rounded-[10px] border border-border bg-muted/30 lg:h-[580px] xl:h-[640px]"
                    />
                    {loading && (
                        <div className="absolute inset-0 z-10 overflow-hidden rounded-[10px]">
                            <Skeleton className="h-full w-full" />
                        </div>
                    )}
                    {!loading && plottedWorkers.length === 0 && (
                        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                            <div className="max-w-sm rounded-lg border border-border bg-background/95 px-4 py-3 text-center shadow-sm">
                                <p className="text-sm font-medium">
                                    {t('dispatch.map.no_gps')}
                                </p>
                                <p className="mt-1 text-xs text-muted-foreground">
                                    {onlineWithoutGpsCount > 0
                                        ? t('dispatch.map.online_without_fix', {
                                              count: onlineWithoutGpsCount,
                                          })
                                        : t('dispatch.map.no_online')}
                                </p>
                            </div>
                        </div>
                    )}
                    <div
                        className="absolute top-2 left-2 flex max-w-[calc(100%-1.5rem)] flex-wrap items-center gap-x-3 gap-y-1.5 rounded-lg border border-border bg-background/95 px-3 py-2 text-xs text-muted-foreground shadow-sm"
                        aria-label="Marker legend"
                    >
                        <span className="inline-flex items-center gap-1.5">
                            <img
                                src="/images/marker-online.svg"
                                alt=""
                                className="h-5 w-4"
                            />
                            {t('dispatch.map.legend_online_idle')}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                            <img
                                src="/images/marker-busy.svg"
                                alt=""
                                className="h-5 w-4"
                            />
                            {t('dispatch.map.busy')}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                            <img
                                src="/images/marker-stale.svg"
                                alt=""
                                className="h-5 w-4"
                            />
                            {t('dispatch.map.legend_stale')}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                            <img
                                src="/images/marker-offline.svg"
                                alt=""
                                className="h-5 w-4"
                            />
                            {t('dispatch.map.legend_offline')}
                        </span>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
