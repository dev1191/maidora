import { Head, Link } from '@inertiajs/react';
import type { CSSProperties } from 'react';
import { Button } from '@/components/ui/button';
import { services } from '@/routes/website';

type ServiceDetail = {
    id: number;
    name: string;
    slug: string;
    description: string | null;
    category_name: string | null;
    default_duration_minutes: number;
    packages: Array<{
        id: number;
        name: string;
        description: string | null;
        duration_minutes: number;
        base_price: number;
        currency: string;
        addons: Array<{
            id: number;
            name: string;
            price: number;
            currency: string;
            duration_delta_minutes: number;
        }>;
    }>;
};

export default function ServiceShow({ service }: { service: ServiceDetail }) {
    return (
        <>
            <Head title={service.name} />

            <div className="mx-auto max-w-[1440px] space-y-12 px-4 py-14 sm:px-6 lg:px-12 lg:py-20">
                <div className="max-w-3xl space-y-4">
                    <Link
                        href={services()}
                        className="inline-block text-sm font-semibold text-foreground underline decoration-primary decoration-2 underline-offset-4 hover:text-primary"
                    >
                        All Services
                    </Link>

                    <div
                        className="hm-enter flex flex-wrap items-center gap-3"
                        style={{ '--i': 0 } as CSSProperties}
                    >
                        <h1 className="text-[clamp(2.25rem,3.6vw,3.5rem)] font-bold text-foreground">
                            {service.name}
                        </h1>
                        {service.category_name && (
                            <span className="inline-flex rounded-full border border-border px-3 py-1 text-xs font-medium text-muted-foreground">
                                {service.category_name}
                            </span>
                        )}
                    </div>

                    {service.description && (
                        <p
                            className="hm-enter max-w-[56ch] text-base leading-relaxed text-muted-foreground sm:text-lg"
                            style={{ '--i': 1 } as CSSProperties}
                        >
                            {service.description}
                        </p>
                    )}
                </div>

                <div className="space-y-6">
                    <h2 className="text-2xl font-bold text-foreground">
                        Available Packages
                    </h2>

                    <div className="grid gap-6 md:grid-cols-2">
                        {service.packages.map((pkg, index) => (
                            <div
                                key={pkg.id}
                                data-reveal=""
                                style={{ '--i': index } as CSSProperties}
                                className="flex flex-col justify-between rounded-[12px] border border-border bg-background p-6"
                            >
                                <div>
                                    <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
                                        <div>
                                            <h3 className="text-lg font-semibold text-foreground">
                                                {pkg.name}
                                            </h3>
                                            <p className="num mt-1 text-xs text-muted-foreground">
                                                {pkg.duration_minutes} minutes
                                            </p>
                                        </div>
                                        <span className="num text-xl font-bold text-primary">
                                            {pkg.currency} {pkg.base_price}
                                        </span>
                                    </div>

                                    {pkg.description && (
                                        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                                            {pkg.description}
                                        </p>
                                    )}
                                </div>

                                {pkg.addons.length > 0 && (
                                    <div className="mt-6 border-t border-border pt-4">
                                        <p className="text-xs font-semibold text-foreground">
                                            Compatible Add-ons
                                        </p>
                                        <ul className="mt-2 space-y-2 text-xs text-muted-foreground">
                                            {pkg.addons.map((addon) => (
                                                <li
                                                    key={addon.id}
                                                    className="flex justify-between gap-4"
                                                >
                                                    <span>
                                                        {addon.name} (
                                                        <span className="num">
                                                            +
                                                            {
                                                                addon.duration_delta_minutes
                                                            }{' '}
                                                            mins
                                                        </span>
                                                        )
                                                    </span>
                                                    <span className="num font-semibold text-foreground">
                                                        +{addon.currency}{' '}
                                                        {addon.price}
                                                    </span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                <Button
                    asChild
                    variant="outline"
                    className="h-11 rounded-[10px] px-6 text-sm font-semibold"
                >
                    <Link href={services()}>Back to Services</Link>
                </Button>
            </div>
        </>
    );
}
