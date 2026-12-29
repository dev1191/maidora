import { ExternalLink } from 'lucide-react';
import {
    Map as MapLibreMap,
    Marker,
    NavigationControl,
    setWorkerUrl,
} from 'maplibre-gl';
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url';
import 'maplibre-gl/dist/maplibre-gl.css';
import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

setWorkerUrl(workerUrl);

export type AppMapProps = {
    latitude: number;
    longitude: number;
    label?: string;
    draggable?: boolean;
    onChange?: (coords: { latitude: number; longitude: number }) => void;
    className?: string;
    heightClassName?: string;
    zoom?: number;
};

export function AppMap({
    latitude,
    longitude,
    label = 'Map location',
    draggable = false,
    onChange,
    className,
    heightClassName = 'h-72',
    zoom = 15,
}: AppMapProps) {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const mapRef = useRef<MapLibreMap | null>(null);
    const markerRef = useRef<Marker | null>(null);
    const onChangeRef = useRef(onChange);
    onChangeRef.current = onChange;

    const openUrl = `https://www.openstreetmap.org/?mlat=${latitude}&mlon=${longitude}#map=16/${latitude}/${longitude}`;

    useEffect(() => {
        if (!containerRef.current) {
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
                            'https://tiles.stadiamaps.com/tiles/alidade_smooth/{z}/{x}/{y}.png',
                        ],
                        tileSize: 256,
                        attribution:
                            '© Stadia Maps © OpenMapTiles © OpenStreetMap contributors',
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
            center: [longitude, latitude],
            zoom,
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

        const el = document.createElement('img');
        el.src = '/images/map-marker.svg';
        el.alt = label;
        el.style.width = '32px';
        el.style.height = '40px';
        el.style.cursor = draggable ? 'grab' : 'default';

        const marker = new Marker({
            element: el,
            anchor: 'bottom',
            draggable,
        })
            .setLngLat([longitude, latitude])
            .addTo(map);

        if (draggable) {
            marker.on('dragend', () => {
                const pos = marker.getLngLat();
                onChangeRef.current?.({
                    latitude: Number(pos.lat.toFixed(7)),
                    longitude: Number(pos.lng.toFixed(7)),
                });
            });

            map.on('click', (e) => {
                marker.setLngLat(e.lngLat);
                onChangeRef.current?.({
                    latitude: Number(e.lngLat.lat.toFixed(7)),
                    longitude: Number(e.lngLat.lng.toFixed(7)),
                });
            });
        }

        mapRef.current = map;
        markerRef.current = marker;

        return () => {
            marker.remove();
            map.remove();
            markerRef.current = null;
            mapRef.current = null;
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [draggable]);

    useEffect(() => {
        if (!mapRef.current || !markerRef.current) {
            return;
        }
        markerRef.current.setLngLat([longitude, latitude]);
        mapRef.current.setCenter([longitude, latitude]);
    }, [latitude, longitude]);

    return (
        <div
            className={cn(
                'overflow-hidden rounded-[10px] border border-border bg-muted/30',
                className,
            )}
        >
            <div
                ref={containerRef}
                aria-label={label}
                className={cn('w-full', heightClassName)}
            />
            <div className="flex items-center justify-between gap-2 border-t border-border px-3 py-2 text-xs text-muted-foreground">
                <span className="tabular-nums">
                    {latitude.toFixed(6)}, {longitude.toFixed(6)}
                </span>
                <a
                    href={openUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-foreground hover:underline"
                >
                    Open map
                    <ExternalLink className="size-3" />
                </a>
            </div>
        </div>
    );
}
