<?php

use App\Domain\Catalog\Models\Coupon;
use App\Domain\Catalog\Models\Service;
use App\Domain\Catalog\Models\ServiceCategory;
use App\Domain\Identity\Support\PermissionCatalog;
use App\Enums\CouponDiscountType;

test('coupon permissions enforce view and manage boundaries', function () {
    $dispatcher = createStaffUser(PermissionCatalog::ROLE_DISPATCHER);
    $finance = createStaffUser(PermissionCatalog::ROLE_FINANCE);

    $coupon = Coupon::query()->create([
        'code' => 'VIEWONLY',
        'name' => 'View Only Coupon',
        'discount_type' => CouponDiscountType::Percentage,
        'discount_value' => 10,
        'first_booking_only' => false,
        'is_active' => true,
    ]);

    $this->actingAs($dispatcher)
        ->get(route('admin.coupons.index'))
        ->assertForbidden();

    $this->actingAs($dispatcher)
        ->post(route('admin.coupons.store'), [])
        ->assertForbidden();

    $this->actingAs($finance)
        ->get(route('admin.coupons.index'))
        ->assertOk();

    $this->actingAs($finance)
        ->post(route('admin.coupons.store'), [
            'code' => 'FINANCE10',
            'name' => 'Finance Try',
            'discount_type' => CouponDiscountType::Fixed->value,
            'discount_value' => 10,
            'first_booking_only' => false,
            'is_active' => true,
        ])
        ->assertForbidden();

    $this->actingAs($finance)
        ->patch(route('admin.coupons.toggle', $coupon))
        ->assertForbidden();

    $this->actingAs($finance)
        ->delete(route('admin.coupons.destroy', $coupon))
        ->assertForbidden();
});

test('catalog manager can create, update, toggle, and delete coupons with category and service pivots', function () {
    $catalogManager = createStaffUser(PermissionCatalog::ROLE_CATALOG_MANAGER);
    $category = ServiceCategory::factory()->create(['active' => true]);
    $otherCategory = ServiceCategory::factory()->create(['active' => true]);
    $service = Service::factory()->create(['category_id' => $category->id, 'active' => true]);
    $otherService = Service::factory()->create(['category_id' => $otherCategory->id, 'active' => true]);

    $this->actingAs($catalogManager)
        ->post(route('admin.coupons.store'), [
            'code' => 'welcome20',
            'name' => 'Welcome 20% Off',
            'description' => 'First order promo',
            'discount_type' => CouponDiscountType::Percentage->value,
            'discount_value' => 20,
            'max_discount_amount' => 50,
            'min_booking_amount' => 100,
            'usage_limit_total' => 100,
            'usage_limit_per_user' => 1,
            'first_booking_only' => true,
            'is_active' => true,
            'category_ids' => [$category->id],
            'service_ids' => [$service->id],
        ])
        ->assertRedirect();

    $coupon = Coupon::query()->where('code', 'WELCOME20')->firstOrFail();

    expect($coupon->created_by)->toBe($catalogManager->id)
        ->and($coupon->categories()->pluck('service_categories.id')->all())->toBe([$category->id])
        ->and($coupon->services()->pluck('services.id')->all())->toBe([$service->id])
        ->and($coupon->isApplicableTo($service->id, $category->id))->toBeTrue()
        ->and($coupon->isApplicableTo($otherService->id, $otherCategory->id))->toBeFalse();

    $this->actingAs($catalogManager)
        ->put(route('admin.coupons.update', $coupon), [
            'code' => 'WELCOME25',
            'name' => 'Welcome 25 Fixed',
            'discount_type' => CouponDiscountType::Fixed->value,
            'discount_value' => 25,
            'first_booking_only' => false,
            'is_active' => true,
            'category_ids' => [],
            'service_ids' => [],
        ])
        ->assertRedirect();

    $coupon->refresh();

    expect($coupon->code)->toBe('WELCOME25')
        ->and($coupon->categories()->count())->toBe(0)
        ->and($coupon->services()->count())->toBe(0)
        ->and($coupon->isApplicableTo($otherService->id, $otherCategory->id))->toBeTrue();

    $this->actingAs($catalogManager)
        ->patch(route('admin.coupons.toggle', $coupon))
        ->assertRedirect();

    expect($coupon->fresh()->is_active)->toBeFalse();

    $this->actingAs($catalogManager)
        ->delete(route('admin.coupons.destroy', $coupon))
        ->assertRedirect();

    expect(Coupon::query()->find($coupon->id))->toBeNull()
        ->and(Coupon::withTrashed()->find($coupon->id))->not->toBeNull();
});
