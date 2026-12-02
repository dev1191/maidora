import { Head } from '@inertiajs/react';
import type { CSSProperties } from 'react';

type ZoneItem = {
    id: number;
    name: string;
    code: string;
    dispatch_radius_km: string;
    timezone: string;
};

export default function Areas({ zones }: { zones: ZoneItem[] }) {
    return (
        <>
            <Head title="Areas We Serve" />

            <div className="mx-auto max-w-[1440px] space-y-12 px-4 py-14 sm:px-6 lg:px-12 lg:py-20">
                <div className="max-w-2xl space-y-4">
                    <h1
                        className="hm-enter text-[clamp(2.25rem,3.6vw,3.5rem)] font-bold text-foreground"
                        style={{ '--i': 0 } as CSSProperties}
                    >
                        Areas We Serve
                    </h1>
                    <p
                        className="hm-enter max-w-[54ch] text-base leading-relaxed text-muted-foreground sm:text-lg"
                        style={{ '--i': 1 } as CSSProperties}
                    >
                        We launch in focused zones to ensure fast arrival times
                        and dependable worker availability.
                    </p>
                </div>

                {zones.length === 0 ? (
                    <div className="rounded-[12px] border border-border bg-secondary/40 p-10 text-center text-sm text-muted-foreground">
                        Active service zones will be announced soon.
                    </div>
                ) : (
                    <div className="ruled">
                        {zones.map((zone, index) => (
                            <div
                                key={zone.id}
                                data-reveal=""
                                style={{ '--i': index } as CSSProperties}
                                className="grid gap-3 py-6 sm:grid-cols-12 sm:items-center"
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
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </>
    );
}
