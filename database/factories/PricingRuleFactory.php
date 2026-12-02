<?php

namespace Database\Factories;

use App\Domain\Catalog\Models\PricingRule;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<PricingRule>
 */
class PricingRuleFactory extends Factory
{
    protected $model = PricingRule::class;

    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'name' => fake()->words(3, true),
            'code' => strtoupper(fake()->unique()->lexify('RULE-????')),
            'zone_id' => null,
            'service_id' => null,
            'modifier_type' => 'percentage',
            'modifier_value' => '0.00',
            'tax_rate_percent' => null,
            'platform_fee_amount' => null,
            'policy_version' => 'v1',
            'effective_from' => now()->subDay(),
            'effective_until' => null,
            'active' => true,
        ];
    }
}
