import { Head } from '@inertiajs/react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useTranslation } from 'react-i18next';
import {
    type PricingRuleItem,
    PricingRulesCard,
} from './partials/pricing-rules-card';
import {
    ZoneAvailabilityCard,
    type ZoneRuleItem,
} from './partials/zone-availability-card';

type Props = {
    zoneRules: ZoneRuleItem[];
    pricingRules: PricingRuleItem[];
    zones: Array<{ id: number; name: string; code: string }>;
    services: Array<{ id: number; name: string }>;
};

export default function PricingIndex({
    zoneRules,
    pricingRules,
    zones,
    services,
}: Props) {
    const { t } = useTranslation('admin');
    const activeZoneRules = zoneRules.filter((rule) => rule.active).length;
    const activePricingRules = pricingRules.filter(
        (rule) => rule.active,
    ).length;

    const summary = [
        {
            label: t('pricing.summary.active_availability_rules'),
            value: `${activeZoneRules} / ${zoneRules.length}`,
        },
        {
            label: t('pricing.summary.active_pricing_overrides'),
            value: `${activePricingRules} / ${pricingRules.length}`,
        },
        {
            label: t('pricing.summary.service_zones'),
            value: String(zones.length),
        },
        {
            label: t('pricing.summary.catalog_services'),
            value: String(services.length),
        },
    ];

    return (
        <>
            <Head title={t('pricing.title')} />

            <div className="max-w-8xl mx-auto flex w-full flex-1 flex-col gap-8 p-4 md:p-6">
                <header className="space-y-2 border-b border-border pb-6">
                    <h1 className="min-w-0 text-3xl font-semibold tracking-tight [overflow-wrap:break-word] text-foreground">
                        {t('pricing.title')}
                    </h1>
                    <p className="max-w-2xl text-sm text-muted-foreground">
                        {t('pricing.subtitle')}
                    </p>
                </header>

                <dl className="grid grid-cols-2 divide-y divide-border border-b border-border sm:grid-cols-4 sm:divide-x sm:divide-y-0">
                    {summary.map((item) => (
                        <div
                            key={item.label}
                            className="flex flex-col gap-1 py-4 sm:px-5 sm:first:pl-0 sm:last:pr-0"
                        >
                            <dt className="text-xs text-muted-foreground">
                                {item.label}
                            </dt>
                            <dd className="text-2xl font-semibold tracking-tight text-foreground tabular-nums">
                                {item.value}
                            </dd>
                        </div>
                    ))}
                </dl>

                <Tabs defaultValue="availability" className="w-full space-y-4">
                    <TabsList>
                        <TabsTrigger value="availability">
                            {t('pricing.tabs.availability')}
                            <span className="rounded-md bg-muted px-1.5 py-0.5 text-xs font-medium text-white tabular-nums">
                                {zoneRules.length}
                            </span>
                        </TabsTrigger>
                        <TabsTrigger value="pricing">
                            {t('pricing.tabs.pricing')}
                            <span className="rounded-md bg-muted px-1.5 py-0.5 text-xs font-medium text-white tabular-nums">
                                {pricingRules.length}
                            </span>
                        </TabsTrigger>
                    </TabsList>

                    <TabsContent value="availability" className="mt-0">
                        <ZoneAvailabilityCard
                            zoneRules={zoneRules}
                            zones={zones}
                            services={services}
                        />
                    </TabsContent>

                    <TabsContent value="pricing" className="mt-0">
                        <PricingRulesCard
                            pricingRules={pricingRules}
                            zones={zones}
                            services={services}
                        />
                    </TabsContent>
                </Tabs>
            </div>
        </>
    );
}
