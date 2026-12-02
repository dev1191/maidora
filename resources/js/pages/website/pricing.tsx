import { Head, Link } from '@inertiajs/react';
import type { CSSProperties } from 'react';
import { show } from '@/routes/website/services';

type Props = {
    services: Array<{
        id: number;
        name: string;
        slug: string;
        packages: Array<{
            id: number;
            name: string;
            duration_minutes: number;
            base_price: number;
            currency: string;
        }>;
    }>;
    addons: Array<{
        id: number;
        name: string;
        description: string | null;
        price: string;
        currency: string;
        duration_delta_minutes: number;
    }>;
};

export default function Pricing({ services, addons }: Props) {
    return (
        <>
            <Head title="Pricing" />

            <div className="mx-auto max-w-[1440px] space-y-14 px-4 py-14 sm:px-6 lg:px-12 lg:py-20">
                <div className="max-w-2xl space-y-4">
                    <h1
                        className="hm-enter text-[clamp(2.25rem,3.6vw,3.5rem)] font-bold text-foreground"
                        style={{ '--i': 0 } as CSSProperties}
                    >
                        Package &amp; Add-on Pricing
                    </h1>
                    <p
                        className="hm-enter max-w-[54ch] text-base leading-relaxed text-muted-foreground sm:text-lg"
                        style={{ '--i': 1 } as CSSProperties}
                    >
                        Base package rates are listed below. Zone adjustments,
                        applicable taxes, and exact totals are shown in full
                        before you confirm any booking.
                    </p>
                </div>

                <div className="space-y-10">
                    {services.map((service, index) => (
                        <div
                            key={service.id}
                            data-reveal=""
                            style={{ '--i': index } as CSSProperties}
                            className="space-y-4"
                        >
                            <div className="flex flex-wrap items-baseline justify-between gap-4">
                                <h2 className="text-2xl font-bold text-foreground">
                                    {service.name}
                                </h2>
                                <Link
                                    href={show(service.slug)}
                                    className="text-sm font-semibold text-foreground underline decoration-primary decoration-2 underline-offset-4 hover:text-primary"
                                >
                                    View details
                                </Link>
                            </div>

                            <div className="ruled">
                                {service.packages.map((pkg) => (
                                    <div
                                        key={pkg.id}
                                        className="flex flex-wrap items-center justify-between gap-4 py-4 text-sm"
                                    >
                                        <div className="flex flex-wrap items-baseline gap-3">
                                            <span className="font-semibold text-foreground">
                                                {pkg.name}
                                            </span>
                                            <span className="num text-xs text-muted-foreground">
                                                {pkg.duration_minutes} mins
                                            </span>
                                        </div>
                                        <span className="num text-base font-bold text-primary">
                                            {pkg.currency} {pkg.base_price}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {addons.length > 0 && (
                    <div className="space-y-4 pt-4">
                        <h2 className="text-2xl font-bold text-foreground">
                            Optional Add-ons
                        </h2>
                        <div className="ruled">
                            {addons.map((addon) => (
                                <div
                                    key={addon.id}
                                    className="flex flex-wrap items-center justify-between gap-4 py-4 text-sm"
                                >
                                    <div className="flex flex-wrap items-baseline gap-3">
                                        <span className="font-semibold text-foreground">
                                            {addon.name}
                                        </span>
                                        <span className="num text-xs text-muted-foreground">
                                            +{addon.duration_delta_minutes} mins
                                        </span>
                                    </div>
                                    <span className="num text-base font-bold text-primary">
                                        +{addon.currency} {addon.price}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </>
    );
}
