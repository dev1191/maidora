<?php

namespace Database\Seeders;

use App\Domain\Catalog\Models\PricingRule;
use App\Domain\Catalog\Models\Service;
use App\Domain\Catalog\Models\ZoneServiceRule;
use App\Domain\Zone\Models\ServiceZone;
use Illuminate\Database\Seeder;

class ZonePricingSeeder extends Seeder
{
    public function run(): void
    {
        $zones = ServiceZone::query()->where('active', true)->get()->keyBy('code');
        $services = Service::query()->where('active', true)->get();

        if ($services->isEmpty()) {
            return;
        }

        $zoneDefaults = [
            'BTW-CENTRAL' => [
                'min_notice_minutes' => 60,
                'instant_enabled' => true,
                'scheduled_enabled' => true,
                'capacity_limit' => 12,
            ],
            'DEL-CENTRAL' => [
                'min_notice_minutes' => 30,
                'instant_enabled' => true,
                'scheduled_enabled' => true,
                'capacity_limit' => 20,
            ],
            'GZB-CENTRAL' => [
                'min_notice_minutes' => 90,
                'instant_enabled' => false,
                'scheduled_enabled' => true,
                'capacity_limit' => 8,
            ],
        ];

        foreach ($zones as $code => $zone) {
            $defaults = $zoneDefaults[$code] ?? [
                'min_notice_minutes' => 60,
                'instant_enabled' => true,
                'scheduled_enabled' => true,
                'capacity_limit' => null,
            ];

            foreach ($services as $service) {
                ZoneServiceRule::query()->updateOrCreate(
                    [
                        'zone_id' => $zone->id,
                        'service_id' => $service->id,
                    ],
                    [
                        'active' => true,
                        ...$defaults,
                    ],
                );
            }
        }

        $effectiveFrom = now()->startOfDay();

        $pricingRules = [
            [
                'code' => 'STANDARD-V1',
                'name' => 'Standard Platform Fee',
                'zone_id' => null,
                'service_id' => null,
                'modifier_type' => 'percentage',
                'modifier_value' => '0.00',
                'tax_rate_percent' => '5.00',
                'platform_fee_amount' => '10.00',
                'policy_version' => 'v1',
                'effective_from' => $effectiveFrom,
                'effective_until' => null,
                'active' => true,
            ],
            [
                'code' => 'DELHI-PEAK-V1',
                'name' => 'New Delhi Peak Concierge Fee',
                'zone_id' => $zones->get('DEL-CENTRAL')?->id,
                'service_id' => null,
                'modifier_type' => 'percentage',
                'modifier_value' => '10.00',
                'tax_rate_percent' => '5.00',
                'platform_fee_amount' => '15.00',
                'policy_version' => 'v1',
                'effective_from' => $effectiveFrom,
                'effective_until' => null,
                'active' => true,
            ],
            [
                'code' => 'GZB-SCHEDULED-V1',
                'name' => 'Ghaziabad Scheduled-Only Service Fee',
                'zone_id' => $zones->get('GZB-CENTRAL')?->id,
                'service_id' => null,
                'modifier_type' => 'fixed_fee',
                'modifier_value' => '25.00',
                'tax_rate_percent' => '5.00',
                'platform_fee_amount' => '10.00',
                'policy_version' => 'v1',
                'effective_from' => $effectiveFrom,
                'effective_until' => null,
                'active' => true,
            ],
        ];

        foreach ($pricingRules as $rule) {
            PricingRule::query()->updateOrCreate(
                ['code' => $rule['code']],
                $rule,
            );
        }
    }
}
