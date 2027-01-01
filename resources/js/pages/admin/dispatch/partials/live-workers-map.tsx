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
import { AppSelect } from '@/components/app-select';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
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

function getStatusLabel(worker: OnlineWorker): string {
    if (worker.is_stale) {
        return 'Stale GPS';
    }
    return worker.availability_status;
}

function markerLabel(worker: OnlineWorker): string {
    return `${worker.display_name} (${getStatusLabel(worker)})`;
}

function createMarkerElement(worker: OnlineWorker): HTMLButtonElement {
    const button = document.createElement('button');
    button.type = 'button';
    button.className =
        'block cursor-pointer border-0 bg-transparent p-0 leading-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring';
    button.setAttribute('aria-label', markerLabel(worker));

    const img = document.createElement('img');
    img.src = getMarkerImage(worker);
    img.alt = '';
    img.className = 'block h-11 w-9';
    img.style.opacity = worker.is_stale ? '0.85' : '1';
    button.append(img);

    return button;
}

function buildPopupContent(worker: OnlineWorker): HTMLDivElement {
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
    status.textContent = `Status: ${getStatusLabel(worker)}`;
    popupContent.append(status);

    if (worker.home_zone_name) {
        const zone = document.createElement('div');
        zone.textContent = `Zone: ${worker.home_zone_name}`;
        popupContent.append(zone);
    }

    if (worker.location_updated_at) {
        const ping = document.createElement('div');
        ping.className = 'mt-0.5 text-muted-foreground tabular-nums';
        ping.textContent = `Last ping: ${worker.location_updated_at}`;
        popupContent.append(ping);
    }

    const profileLink = document.createElement('a');
    profileLink.href = workerShow(worker.id).url;
    profileLink.className =
        'mt-1.5 inline-block font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';
    profileLink.textContent = 'View worker';
    popupContent.append(profileLink);

    return popupContent;
}

export function LiveWorkersMap({ workers }: { workers: OnlineWorker[] }) {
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
                        buildPopupContent(worker),
                    ),
                );

                const element = existing.getElement();
                element.setAttribute('aria-label', markerLabel(worker));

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
                buildPopupContent(worker),
            );

            const marker = new Marker({
                element: createMarkerElement(worker),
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
                        Live Workers Map
                    </CardTitle>
                    <Badge variant="secondary" className="tabular-nums">
                        {plottedWorkers.length} pinned
                    </Badge>
                    {onlineWithoutGpsCount > 0 && (
                        <Badge variant="warning" className="tabular-nums">
                            {onlineWithoutGpsCount} online without GPS
                        </Badge>
                    )}
                </div>
                <div className="flex items-center gap-2">
                    <Label htmlFor="map-worker-status-filter">
                        Worker status
                    </Label>
                    <AppSelect
                        id="map-worker-status-filter"
                        containerClassName="w-40"
                        className="h-9"
                        value={statusFilter}
                        onValueChange={setStatusFilter}
                        options={[
                            { value: 'all', label: 'All workers' },
                            { value: 'online', label: 'Online (Idle)' },
                            { value: 'busy', label: 'Busy' },
                            { value: 'stale', label: 'Stale GPS' },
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
                    {plottedWorkers.length === 0 && (
                        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                            <div className="max-w-sm rounded-lg border border-border bg-background/95 px-4 py-3 text-center shadow-sm">
                                <p className="text-sm font-medium">
                                    No workers with GPS to show
                                </p>
                                <p className="mt-1 text-xs text-muted-foreground">
                                    {onlineWithoutGpsCount > 0
                                        ? `${onlineWithoutGpsCount} online without a GPS fix — see the Workers tab.`
                                        : 'No workers are online right now.'}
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
                            Online (idle)
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                            <img
                                src="/images/marker-busy.svg"
                                alt=""
                                className="h-5 w-4"
                            />
                            Busy
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                            <img
                                src="/images/marker-stale.svg"
                                alt=""
                                className="h-5 w-4"
                            />
                            Stale GPS
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                            <img
                                src="/images/marker-offline.svg"
                                alt=""
                                className="h-5 w-4"
                            />
                            Offline
                        </span>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
