import { Head } from "@inertiajs/react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
    type PricingRuleItem,
    PricingRulesCard,
} from "./partials/pricing-rules-card";
import {
    ZoneAvailabilityCard,
    type ZoneRuleItem,
} from "./partials/zone-availability-card";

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
    const activeZoneRules = zoneRules.filter((rule) => rule.active).length;
    const activePricingRules = pricingRules.filter(
        (rule) => rule.active,
    ).length;

    const summary = [
        {
            label: "Active availability rules",
            value: `${activeZoneRules} / ${zoneRules.length}`,
        },
        {
            label: "Active pricing overrides",
            value: `${activePricingRules} / ${pricingRules.length}`,
        },
        {
            label: "Service zones",
            value: String(zones.length),
        },
        {
            label: "Catalog services",
            value: String(services.length),
        },
    ];

    return (
        <>
            <Head title="Zone Pricing & Availability" />

            <div className="mx-auto flex w-full max-w-8xl flex-1 flex-col gap-8 p-4 md:p-6">
                <header className="space-y-2 border-b border-border pb-6">
                    <h1 className="min-w-0 text-3xl font-semibold tracking-tight text-foreground [overflow-wrap:break-word]">
                        Zone pricing &amp; availability
                    </h1>
                    <p className="max-w-2xl text-sm text-muted-foreground">
                        Control which services are active per zone and override
                        global pricing and tax settings for specific zones or
                        services.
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

                <Tabs defaultValue="availability" className="space-y-6">
                    <TabsList className="h-auto w-full justify-start gap-6 rounded-none border-b border-border bg-transparent p-0">
                        <TabsTrigger
                            value="availability"
                            className="rounded-none border-b-2 border-transparent px-0 pt-1 pb-3 text-sm font-medium text-muted-foreground shadow-none data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-foreground data-[state=active]:shadow-none"
                        >
                            Zone availability
                            <span className="ml-2 text-xs text-muted-foreground tabular-nums">
                                {zoneRules.length}
                            </span>
                        </TabsTrigger>
                        <TabsTrigger
                            value="pricing"
                            className="rounded-none border-b-2 border-transparent px-0 pt-1 pb-3 text-sm font-medium text-muted-foreground shadow-none data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-foreground data-[state=active]:shadow-none"
                        >
                            Pricing overrides
                            <span className="ml-2 text-xs text-muted-foreground tabular-nums">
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
