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
use App\Enums\WorkerServiceEligibilityStatus;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Inertia\Testing\AssertableInertia as Assert;

test('public website pricing and areas pages render live records', function () {
    $category = ServiceCategory::factory()->create(['active' => true]);
    $service = Service::factory()->create(['category_id' => $category->id, 'slug' => 'home-clean', 'active' => true]);
    Service::factory()->create(['category_id' => $category->id, 'slug' => 'hidden-clean', 'active' => false]);
    ServicePackage::factory()->create(['service_id' => $service->id, 'active' => true]);
    ServiceZone::factory()->create(['active' => true]);

    $this->get(route('website.pricing'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('website/pricing')
            ->has('services', 1)
            ->where('services.0.id', $service->id),
        );

    $this->get(route('website.areas'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('website/areas')
            ->has('zones', 1),
        );
});

test('catalog manager can manage pricing rules while dispatcher receives 403', function () {
    $catalogManager = createStaffUser(PermissionCatalog::ROLE_CATALOG_MANAGER);
    $dispatcher = createStaffUser(PermissionCatalog::ROLE_DISPATCHER);
    $zone = ServiceZone::factory()->create(['active' => true]);
    $category = ServiceCategory::factory()->create(['active' => true]);
    $service = Service::factory()->create(['category_id' => $category->id, 'active' => true]);

    $this->actingAs($dispatcher)
        ->get(route('admin.pricing.index'))
        ->assertForbidden();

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

test('catalog manager can create, update, upload images for, and toggle services and categories', function () {
    Storage::fake('public');

    $catalogManager = createStaffUser(PermissionCatalog::ROLE_CATALOG_MANAGER);
    $dispatcher = createStaffUser(PermissionCatalog::ROLE_DISPATCHER);

    $this->actingAs($dispatcher)
        ->get(route('admin.catalog.index'))
        ->assertForbidden();

    $this->actingAs($dispatcher)
        ->post(route('admin.catalog.services.store'), [])
        ->assertForbidden();

    $this->actingAs($catalogManager)
        ->get(route('admin.catalog.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component('admin/catalog/index'));

    $this->actingAs($catalogManager)
        ->post(route('admin.catalog.categories.store'), [
            'name' => 'Deep Cleaning',
            'description' => 'Intensive cleaning services.',
            'image' => UploadedFile::fake()->image('category.jpg', 300, 300),
        ])
        ->assertRedirect();

    $category = ServiceCategory::query()->where('name', 'Deep Cleaning')->firstOrFail();

    expect($category->active)->toBeTrue()
        ->and($category->getFirstMedia('image'))->not->toBeNull();

    $this->actingAs($catalogManager)
        ->post(route('admin.catalog.services.store'), [
            'category_id' => 999999,
            'name' => 'Orphan Service',
            'default_duration_minutes' => 60,
            'pricing_model' => 'duration',
        ])
        ->assertSessionHasErrors('category_id');

    expect(Service::query()->where('name', 'Orphan Service')->exists())->toBeFalse();

    $this->actingAs($catalogManager)
        ->post(route('admin.catalog.services.store'), [
            'category_id' => $category->id,
            'name' => 'Sofa Cleaning',
            'description' => 'Deep sofa care at home.',
            'included_items' => ['Vacuuming', 'Stain care'],
            'excluded_items' => ['Leather conditioning'],
            'default_duration_minutes' => 90,
            'pricing_model' => 'duration',
            'requires_skill' => true,
            'image' => UploadedFile::fake()->image('service.jpg', 400, 250),
        ])
        ->assertRedirect();

    $service = Service::query()->where('name', 'Sofa Cleaning')->firstOrFail();

    expect($service->category_id)->toBe($category->id)
        ->and($service->included_items)->toBe(['Vacuuming', 'Stain care'])
        ->and($service->excluded_items)->toBe(['Leather conditioning'])
        ->and($service->default_duration_minutes)->toBe(90)
        ->and($service->requires_skill)->toBeTrue()
        ->and($service->active)->toBeTrue()
        ->and($service->getFirstMedia('image'))->not->toBeNull();

    $this->actingAs($catalogManager)
        ->put(route('admin.catalog.services.update', $service), [
            'category_id' => $category->id,
            'name' => 'Sofa Deep Cleaning',
            'description' => 'Updated sofa care.',
            'included_items' => ['Vacuuming'],
            'excluded_items' => [],
            'default_duration_minutes' => 120,
            'pricing_model' => 'duration',
            'requires_skill' => false,
        ])
        ->assertRedirect();

    expect($service->fresh()->name)->toBe('Sofa Deep Cleaning')
        ->and($service->fresh()->included_items)->toBe(['Vacuuming'])
        ->and($service->fresh()->excluded_items)->toBe([])
        ->and($service->fresh()->default_duration_minutes)->toBe(120)
        ->and($service->fresh()->requires_skill)->toBeFalse();

    $this->actingAs($catalogManager)
        ->patch(route('admin.catalog.services.toggle', $service))
        ->assertRedirect();

    expect($service->fresh()->active)->toBeFalse();

    $this->actingAs($catalogManager)
        ->post(route('admin.catalog.services.image', $service), [
            'image' => UploadedFile::fake()->image('service-new.jpg', 400, 250),
        ])
        ->assertRedirect();

    expect($service->fresh()->getFirstMedia('image'))->not->toBeNull();

    $this->actingAs($catalogManager)
        ->put(route('admin.catalog.categories.update', $category), [
            'name' => 'Premium Cleaning',
            'description' => 'Updated category description.',
        ])
        ->assertRedirect();

    $this->actingAs($catalogManager)
        ->patch(route('admin.catalog.categories.toggle', $category))
        ->assertRedirect();

    $category->refresh();

    expect($category->name)->toBe('Premium Cleaning')
        ->and($category->active)->toBeFalse();

    $this->actingAs($catalogManager)
        ->get(route('admin.catalog.index'))
        ->assertInertia(fn (Assert $page) => $page
            ->component('admin/catalog/index')
            ->has('categories', 1)
            ->has('services', 1)
            ->where('services.0.included_items', ['Vacuuming'])
            ->where('services.0.excluded_items', []),
        );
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
