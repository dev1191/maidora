import { Head } from '@inertiajs/react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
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
    return (
        <>
            <Head title="Zone Pricing & Availability" />

            <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="border-b border-border pb-5">
                    <h1 className="text-2xl font-semibold tracking-tight text-foreground">
                        Zone Pricing &amp; Service Availability
                    </h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Control which services are active per zone and override
                        global Pricing &amp; Tax Settings for specific zones or
                        services.
                    </p>
                </div>

                <Tabs defaultValue="availability" className="space-y-4">
                    <TabsList>
                        <TabsTrigger value="availability">
                            Zone Availability ({zoneRules.length})
                        </TabsTrigger>
                        <TabsTrigger value="pricing">
                            Pricing Overrides ({pricingRules.length})
                        </TabsTrigger>
                    </TabsList>

                    <TabsContent value="availability">
                        <ZoneAvailabilityCard
                            zoneRules={zoneRules}
                            zones={zones}
                            services={services}
                        />
                    </TabsContent>

                    <TabsContent value="pricing">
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
