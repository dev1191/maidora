<?php

use App\Domain\Catalog\Models\Service;
use App\Domain\Catalog\Models\ServiceCategory;
use App\Domain\Identity\Support\PermissionCatalog;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Inertia\Testing\AssertableInertia as Assert;

test('super admin can upload images for service categories and services', function () {
    Storage::fake('public');

    $admin = createStaffUser(PermissionCatalog::ROLE_SUPER_ADMIN);

    $this->actingAs($admin)
        ->post(route('admin.catalog.categories.store'), [
            'name' => 'Window Care',
            'description' => 'Interior and exterior glass cleaning.',
            'image' => UploadedFile::fake()->image('category.jpg', 600, 600),
        ])
        ->assertRedirect()
        ->assertSessionHasNoErrors();

    $category = ServiceCategory::query()->where('name', 'Window Care')->firstOrFail();

    expect($category->getFirstMedia('image'))->not->toBeNull();
    expect($category->getFirstMediaUrl('image', 'thumb'))->not->toBe('');

    $this->actingAs($admin)
        ->post(route('admin.catalog.services.store'), [
            'category_id' => $category->id,
            'name' => 'Balcony & Glass Clean',
            'description' => 'Full balcony glass and railing wipe.',
            'default_duration_minutes' => 45,
            'pricing_model' => 'package',
            'requires_skill' => false,
            'image' => UploadedFile::fake()->image('service.jpg', 900, 600),
        ])
        ->assertRedirect()
        ->assertSessionHasNoErrors();

    $service = Service::query()->where('name', 'Balcony & Glass Clean')->firstOrFail();

    expect($service->getFirstMedia('image'))->not->toBeNull();
    expect($service->getFirstMediaUrl('image', 'card'))->not->toBe('');

    $this->get(route('website.services'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('website/services/index')
            ->where('services.0.image_url', $service->getFirstMediaUrl('image', 'card'))
        );
});

test('super admin can replace an existing service image and invalid files are rejected', function () {
    Storage::fake('public');

    $admin = createStaffUser(PermissionCatalog::ROLE_SUPER_ADMIN);
    $service = Service::factory()->create();

    $this->actingAs($admin)
        ->post(route('admin.catalog.services.image', $service), [
            'image' => UploadedFile::fake()->create('not-an-image.pdf', 100, 'application/pdf'),
        ])
        ->assertSessionHasErrors('image');

    $this->actingAs($admin)
        ->post(route('admin.catalog.services.image', $service), [
            'image' => UploadedFile::fake()->image('updated.png', 800, 500),
        ])
        ->assertRedirect()
        ->assertSessionHasNoErrors();

    $service->refresh();

    expect($service->getFirstMedia('image'))->not->toBeNull();
    expect($service->getMedia('image'))->toHaveCount(1);
});

test('staff without catalog manage permission cannot upload service images', function () {
    Storage::fake('public');

    $dispatcher = createStaffUser(PermissionCatalog::ROLE_DISPATCHER);
    $service = Service::factory()->create();

    $this->actingAs($dispatcher)
        ->post(route('admin.catalog.services.image', $service), [
            'image' => UploadedFile::fake()->image('service.jpg', 800, 500),
        ])
        ->assertForbidden();
});
