<?php

use App\Domain\Catalog\Models\PricingRule;
use App\Domain\Catalog\Models\Service;
use App\Domain\Catalog\Models\ServiceCategory;
use App\Domain\Catalog\Models\ServicePackage;
use App\Domain\Catalog\Models\ZoneServiceRule;
use App\Domain\Identity\Support\PermissionCatalog;
use App\Domain\Worker\Models\WorkerProfile;
use App\Domain\Worker\Models\WorkerService;
use App\Domain\Zone\Models\ServiceZone;
use App\Enums\PricingModel;
use App\Enums\WorkerServiceEligibilityStatus;

test('public website catalog, service detail, pricing, and areas pages render live records', function () {
    $category = ServiceCategory::factory()->create(['active' => true]);
    $service = Service::factory()->create(['category_id' => $category->id, 'slug' => 'home-clean', 'active' => true]);
    $inactive = Service::factory()->create(['category_id' => $category->id, 'slug' => 'hidden-clean', 'active' => false]);
    ServicePackage::factory()->create(['service_id' => $service->id, 'active' => true]);
    ServiceZone::factory()->create(['active' => true]);

    $this->get(route('website.services'))->assertOk();
    $this->get(route('website.services.show', 'home-clean'))->assertOk();
    $this->get(route('website.services.show', $inactive->slug))->assertNotFound();
    $this->get(route('website.pricing'))->assertOk();
    $this->get(route('website.areas'))->assertOk();
});

test('catalog manager can create catalog entities and pricing rules while dispatcher receives 403', function () {
    $catalogManager = createStaffUser(PermissionCatalog::ROLE_CATALOG_MANAGER);
    $dispatcher = createStaffUser(PermissionCatalog::ROLE_DISPATCHER);
    $zone = ServiceZone::factory()->create(['active' => true]);

    $this->actingAs($dispatcher)
        ->get(route('admin.catalog.index'))
        ->assertForbidden();

    $this->actingAs($catalogManager)
        ->post(route('admin.catalog.categories.store'), [
            'name' => 'Deep Cleaning',
        ])
        ->assertRedirect();

    $category = ServiceCategory::query()->where('name', 'Deep Cleaning')->firstOrFail();

    $this->actingAs($catalogManager)
        ->post(route('admin.catalog.services.store'), [
            'category_id' => $category->id,
            'name' => 'Full Sofa Clean',
            'default_duration_minutes' => 90,
            'pricing_model' => PricingModel::Package->value,
        ])
        ->assertRedirect();

    $service = Service::query()->where('name', 'Full Sofa Clean')->firstOrFail();

    $this->actingAs($catalogManager)
        ->post(route('admin.pricing.zone-rules.upsert'), [
            'zone_id' => $zone->id,
            'service_id' => $service->id,
            'active' => true,
            'min_notice_minutes' => 60,
            'instant_enabled' => true,
            'scheduled_enabled' => true,
        ])
        ->assertRedirect();

    $zoneRule = ZoneServiceRule::query()->where('zone_id', $zone->id)->where('service_id', $service->id)->first();
    expect($zoneRule)->not->toBeNull();

    $this->actingAs($catalogManager)
        ->put(route('admin.pricing.zone-rules.update', $zoneRule), [
            'zone_id' => $zone->id,
            'service_id' => $service->id,
            'active' => true,
            'min_notice_minutes' => 45,
            'instant_enabled' => false,
            'scheduled_enabled' => true,
            'capacity_limit' => 5,
        ])
        ->assertRedirect();

    expect($zoneRule->fresh()->min_notice_minutes)->toBe(45)
        ->and($zoneRule->fresh()->instant_enabled)->toBeFalse()
        ->and($zoneRule->fresh()->capacity_limit)->toBe(5);

    $this->actingAs($catalogManager)
        ->delete(route('admin.pricing.zone-rules.destroy', $zoneRule))
        ->assertRedirect();

    expect(ZoneServiceRule::query()->find($zoneRule->id))->toBeNull();

    $this->actingAs($catalogManager)
        ->post(route('admin.pricing.rules.store'), [
            'name' => 'Festival Peak',
            'code' => 'PEAK-V1',
            'modifier_type' => 'percentage',
            'modifier_value' => '15',
            'policy_version' => 'v2',
            'effective_from' => now()->subMinute()->toDateTimeString(),
        ])
        ->assertRedirect();

    expect(PricingRule::query()->where('code', 'PEAK-V1')->exists())->toBeTrue();
});

test('verifier can approve worker service eligibility', function () {
    $verifier = createStaffUser(PermissionCatalog::ROLE_WORKER_VERIFIER);
    $service = Service::factory()->create(['active' => true]);
    $worker = WorkerProfile::factory()->create();

    $workerService = WorkerService::query()->create([
        'worker_id' => $worker->id,
        'service_id' => $service->id,
        'eligibility_status' => WorkerServiceEligibilityStatus::Pending,
    ]);

    $this->actingAs($verifier)
        ->patch(route('admin.workers.services.review', [$worker, $workerService]), [
            'eligibility_status' => WorkerServiceEligibilityStatus::Approved->value,
        ])
        ->assertRedirect();

    expect($workerService->fresh()->eligibility_status)->toBe(WorkerServiceEligibilityStatus::Approved);
    expect($workerService->fresh()->approved_at)->not->toBeNull();
});
