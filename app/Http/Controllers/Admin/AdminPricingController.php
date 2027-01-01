<?php

namespace App\Http\Controllers\Admin;

use App\Domain\Catalog\Models\PricingRule;
use App\Domain\Catalog\Models\Service;
use App\Domain\Catalog\Models\ZoneServiceRule;
use App\Domain\Zone\Models\ServiceZone;
use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class AdminPricingController extends Controller
{
    public function index(): Response
    {
        Gate::authorize('pricing.manage');

        return Inertia::render('admin/pricing/index', [
            'zoneRules' => ZoneServiceRule::query()
                ->with(['zone:id,name,code', 'service:id,name'])
                ->orderBy('zone_id')
                ->get()
                ->map(fn (ZoneServiceRule $rule): array => [
                    'id' => $rule->id,
                    'zone_id' => $rule->zone_id,
                    'zone_name' => $rule->zone?->name,
                    'service_id' => $rule->service_id,
                    'service_name' => $rule->service?->name,
                    'active' => $rule->active,
                    'min_notice_minutes' => $rule->min_notice_minutes,
                    'instant_enabled' => $rule->instant_enabled,
                    'scheduled_enabled' => $rule->scheduled_enabled,
                    'capacity_limit' => $rule->capacity_limit,
                ]),
            'pricingRules' => PricingRule::query()
                ->with(['zone:id,name', 'service:id,name'])
                ->latest('id')
                ->get()
                ->map(fn (PricingRule $rule): array => [
                    'id' => $rule->id,
                    'name' => $rule->name,
                    'code' => $rule->code,
                    'zone_name' => $rule->zone->name ?? 'All Zones',
                    'service_name' => $rule->service->name ?? 'All Services',
                    'modifier_type' => $rule->modifier_type,
                    'modifier_value' => (float) $rule->modifier_value,
                    'tax_rate_percent' => $rule->tax_rate_percent !== null ? (float) $rule->tax_rate_percent : null,
                    'platform_fee_amount' => $rule->platform_fee_amount !== null ? (float) $rule->platform_fee_amount : null,
                    'policy_version' => $rule->policy_version,
                    'effective_from' => $rule->effective_from->toDateTimeString(),
                    'effective_until' => $rule->effective_until?->toDateTimeString(),
                    'active' => $rule->active,
                ]),
            'zones' => ServiceZone::query()->orderBy('name')->get(['id', 'name', 'code']),
            'services' => Service::query()->orderBy('name')->get(['id', 'name'])
                ->map(fn (Service $service): array => ['id' => $service->id, 'name' => $service->name])
                ->values()
                ->all(),
        ]);
    }

    public function upsertZoneRule(Request $request): RedirectResponse
    {
        Gate::authorize('pricing.manage');

        $validated = $request->validate([
            'zone_id' => ['required', 'integer', 'exists:service_zones,id'],
            'service_id' => ['required', 'integer', 'exists:services,id'],
            'active' => ['required', 'boolean'],
            'min_notice_minutes' => ['required', 'integer', 'min:0', 'max:10080'],
            'instant_enabled' => ['required', 'boolean'],
            'scheduled_enabled' => ['required', 'boolean'],
            'capacity_limit' => ['nullable', 'integer', 'min:1', 'max:1000'],
        ]);

        ZoneServiceRule::query()->updateOrCreate(
            [
                'zone_id' => (int) $validated['zone_id'],
                'service_id' => (int) $validated['service_id'],
            ],
            [
                'active' => (bool) $validated['active'],
                'min_notice_minutes' => (int) $validated['min_notice_minutes'],
                'instant_enabled' => (bool) $validated['instant_enabled'],
                'scheduled_enabled' => (bool) $validated['scheduled_enabled'],
                'capacity_limit' => $validated['capacity_limit'] ?? null,
            ],
        );

        return back()->with('success', __('messages.pricing.zone_rule_saved'));
    }

    public function updateZoneRule(Request $request, ZoneServiceRule $zoneServiceRule): RedirectResponse
    {
        Gate::authorize('pricing.manage');

        $validated = $request->validate([
            'zone_id' => ['required', 'integer', 'exists:service_zones,id'],
            'service_id' => ['required', 'integer', 'exists:services,id'],
            'active' => ['required', 'boolean'],
            'min_notice_minutes' => ['required', 'integer', 'min:0', 'max:10080'],
            'instant_enabled' => ['required', 'boolean'],
            'scheduled_enabled' => ['required', 'boolean'],
            'capacity_limit' => ['nullable', 'integer', 'min:1', 'max:1000'],
        ]);

        $duplicate = ZoneServiceRule::query()
            ->where('zone_id', (int) $validated['zone_id'])
            ->where('service_id', (int) $validated['service_id'])
            ->whereKeyNot($zoneServiceRule->getKey())
            ->exists();

        if ($duplicate) {
            return back()
                ->withErrors(['service_id' => 'A rule already exists for this zone and service.'])
                ->withInput();
        }

        $zoneServiceRule->update([
            'zone_id' => (int) $validated['zone_id'],
            'service_id' => (int) $validated['service_id'],
            'active' => (bool) $validated['active'],
            'min_notice_minutes' => (int) $validated['min_notice_minutes'],
            'instant_enabled' => (bool) $validated['instant_enabled'],
            'scheduled_enabled' => (bool) $validated['scheduled_enabled'],
            'capacity_limit' => $validated['capacity_limit'] ?? null,
        ]);

        return back()->with('success', __('messages.pricing.zone_rule_updated'));
    }

    public function destroyZoneRule(ZoneServiceRule $zoneServiceRule): RedirectResponse
    {
        Gate::authorize('pricing.manage');

        $zoneServiceRule->delete();

        return back()->with('success', __('messages.pricing.zone_rule_deleted'));
    }

    public function storePricingRule(Request $request): RedirectResponse
    {
        Gate::authorize('pricing.manage');

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:150'],
            'code' => ['required', 'string', 'max:64', Rule::unique('pricing_rules', 'code')],
            'zone_id' => ['nullable', 'integer', 'exists:service_zones,id'],
            'service_id' => ['nullable', 'integer', 'exists:services,id'],
            'modifier_type' => ['required', Rule::in(['percentage', 'fixed_fee'])],
            'modifier_value' => ['required', 'numeric'],
            'tax_rate_percent' => ['nullable', 'numeric', 'min:0', 'max:100'],
            'platform_fee_amount' => ['nullable', 'numeric', 'min:0'],
            'policy_version' => ['required', 'string', 'max:32'],
            'effective_from' => ['required', 'date'],
            'effective_until' => ['nullable', 'date', 'after:effective_from'],
        ]);

        PricingRule::query()->create([
            'name' => $validated['name'],
            'code' => strtoupper(trim((string) $validated['code'])),
            'zone_id' => ($validated['zone_id'] ?? null) ?: null,
            'service_id' => ($validated['service_id'] ?? null) ?: null,
            'modifier_type' => $validated['modifier_type'],
            'modifier_value' => number_format((float) $validated['modifier_value'], 2, '.', ''),
            'tax_rate_percent' => isset($validated['tax_rate_percent']) ? number_format((float) $validated['tax_rate_percent'], 2, '.', '') : null,
            'platform_fee_amount' => isset($validated['platform_fee_amount']) ? number_format((float) $validated['platform_fee_amount'], 2, '.', '') : null,
            'policy_version' => $validated['policy_version'],
            'effective_from' => $validated['effective_from'],
            'effective_until' => $validated['effective_until'] ?? null,
            'active' => true,
        ]);

        return back()->with('success', __('messages.pricing.rule_created'));
    }

    public function togglePricingRule(PricingRule $pricingRule): RedirectResponse
    {
        Gate::authorize('pricing.manage');
        $pricingRule->update(['active' => ! $pricingRule->active]);

        return back()->with('success', __('messages.pricing.rule_status_updated'));
    }

    public function updatePricingRule(Request $request, PricingRule $pricingRule): RedirectResponse
    {
        Gate::authorize('pricing.manage');

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'code' => ['required', 'string', 'max:80'],
            'zone_id' => ['required', 'integer', 'exists:service_zones,id'],
            'service_id' => ['required', 'integer', 'exists:services,id'],
            'modifier_type' => ['required', 'in:percentage,fixed_fee'],
            'modifier_value' => ['required', 'numeric'],
            'policy_version' => ['required', 'string', 'max:32'],
        ]);

        $pricingRule->update($validated);

        return back()->with('success', __('messages.pricing.rule_updated'));
    }
}
