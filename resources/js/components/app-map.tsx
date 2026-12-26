import { ExternalLink } from 'lucide-react';
import { cn } from '@/lib/utils';

export type AppMapProps = {
    latitude: number;
    longitude: number;
    label?: string;
    className?: string;
    heightClassName?: string;
    zoomDelta?: number;
};

export function AppMap({
    latitude,
    longitude,
    label = 'Map location',
    className,
    heightClassName = 'h-64',
    zoomDelta = 0.008,
}: AppMapProps) {
    const minLon = longitude - zoomDelta;
    const minLat = latitude - zoomDelta;
    const maxLon = longitude + zoomDelta;
    const maxLat = latitude + zoomDelta;

    const embedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${minLon},${minLat},${maxLon},${maxLat}&layer=mapnik`;
    const openUrl = `https://www.openstreetmap.org/?mlat=${latitude}&mlon=${longitude}#map=16/${latitude}/${longitude}`;

    return (
        <div
            className={cn(
                'overflow-hidden rounded-[10px] border border-border bg-muted/30',
                className,
            )}
        >
            <div className="relative">
                <iframe
                    title={label}
                    src={embedUrl}
                    className={cn('w-full border-0', heightClassName)}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                />
                <img
                    src="/images/map-marker.svg"
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 left-1/2 h-10 w-8 -translate-x-1/2 -translate-y-full drop-shadow-md"
                />
            </div>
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
