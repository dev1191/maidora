<?php

use App\Domain\Catalog\Models\Service;
use App\Domain\Compensation\Models\WorkerCompensationPlan;
use App\Domain\Identity\Support\PermissionCatalog;
use App\Domain\Worker\Models\WorkerDocumentType;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Spatie\Permission\Models\Permission;

uses(RefreshDatabase::class);

beforeEach(function () {
    foreach (PermissionCatalog::allPermissions() as $permission) {
        Permission::findOrCreate($permission, 'web');
    }
});

it('sends translatable names as strings in admin payloads', function () {
    $admin = User::factory()->create(['email_verified_at' => now()]);
    $admin->givePermissionTo(Permission::query()->pluck('id')->all());

    Service::factory()->create(['name' => ['en' => 'Deep Clean']]);
    WorkerCompensationPlan::query()->create([
        'code' => 'SILVER',
        'name' => ['en' => 'Silver'],
        'pay_model' => 'hourly',
        'currency' => 'INR',
        'hourly_rate_minor' => 60000,
    ]);
    WorkerDocumentType::query()->create([
        'name' => ['en' => 'Aadhaar'],
        'description' => ['en' => 'ID proof'],
        'slug' => 'aadhaar',
        'is_required' => true,
        'sort_order' => 1,
    ]);

    $this->actingAs($admin)
        ->get('/admin/workers/create')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('admin/workers/create')
            ->where('services.0.name', 'Deep Clean')
            ->where('compensationPlans.0.name', 'Silver')
            ->where('documentTypes.0.name', 'Aadhaar')
        );

    $this->actingAs($admin)
        ->get('/admin/pricing')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('admin/pricing/index')
            ->where('services.0.name', 'Deep Clean')
        );

    $this->actingAs($admin)
        ->get('/admin/worker-document-types')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('admin/workers/document-types')
            ->where('documentTypes.0.name', 'Aadhaar')
            ->where('documentTypes.0.description', 'ID proof')
        );
});
