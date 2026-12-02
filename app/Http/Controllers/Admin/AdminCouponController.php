<?php

namespace App\Http\Controllers\Admin;

use App\Domain\Catalog\Models\Coupon;
use App\Domain\Catalog\Models\Service;
use App\Domain\Catalog\Models\ServiceCategory;
use App\Enums\CouponDiscountType;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\Catalog\SaveCouponRequest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class AdminCouponController extends Controller
{
    public function index(): Response
    {
        Gate::authorize('coupons.view');

        $coupons = Coupon::query()
            ->with([
                'categories:id,name',
                'services:id,name',
                'creator:id,name',
            ])
            ->withCount('usages')
            ->latest('id')
            ->get()
            ->map(fn (Coupon $coupon): array => [
                'id' => $coupon->id,
                'code' => $coupon->code,
                'name' => $coupon->name,
                'description' => $coupon->description,
                'discount_type' => $coupon->discount_type->value,
                'discount_value' => (float) $coupon->discount_value,
                'max_discount_amount' => $coupon->max_discount_amount !== null ? (float) $coupon->max_discount_amount : null,
                'min_booking_amount' => $coupon->min_booking_amount !== null ? (float) $coupon->min_booking_amount : null,
                'usage_limit_total' => $coupon->usage_limit_total,
                'usage_limit_per_user' => $coupon->usage_limit_per_user,
                'used_count' => $coupon->used_count,
                'usages_count' => $coupon->usages_count,
                'first_booking_only' => $coupon->first_booking_only,
                'starts_at' => $coupon->starts_at?->format('Y-m-d\TH:i'),
                'expires_at' => $coupon->expires_at?->format('Y-m-d\TH:i'),
                'is_active' => $coupon->is_active,
                'is_currently_valid' => $coupon->isCurrentlyValid(),
                'created_by_name' => $coupon->creator?->name,
                'category_ids' => $coupon->categories->pluck('id')->values()->all(),
                'category_names' => $coupon->categories->pluck('name')->values()->all(),
                'service_ids' => $coupon->services->pluck('id')->values()->all(),
                'service_names' => $coupon->services->pluck('name')->values()->all(),
            ]);

        return Inertia::render('admin/coupons/index', [
            'coupons' => $coupons,
            'categories' => ServiceCategory::query()->orderBy('name')->get(['id', 'name']),
            'services' => Service::query()->orderBy('name')->get(['id', 'name']),
            'discountTypes' => collect(CouponDiscountType::cases())->map(fn (CouponDiscountType $type): array => [
                'value' => $type->value,
                'label' => $type === CouponDiscountType::Percentage ? 'Percentage (%)' : 'Fixed Amount',
            ])->values()->all(),
        ]);
    }

    public function store(SaveCouponRequest $request): RedirectResponse
    {
        $validated = $request->validated();

        DB::transaction(function () use ($validated, $request): void {
            $coupon = Coupon::query()->create([
                'code' => $validated['code'],
                'name' => $validated['name'],
                'description' => $validated['description'] ?? null,
                'discount_type' => $validated['discount_type'],
                'discount_value' => $validated['discount_value'],
                'max_discount_amount' => $validated['max_discount_amount'] ?? null,
                'min_booking_amount' => $validated['min_booking_amount'] ?? null,
                'usage_limit_total' => $validated['usage_limit_total'] ?? null,
                'usage_limit_per_user' => $validated['usage_limit_per_user'] ?? null,
                'first_booking_only' => (bool) $validated['first_booking_only'],
                'starts_at' => $validated['starts_at'] ?? null,
                'expires_at' => $validated['expires_at'] ?? null,
                'is_active' => (bool) $validated['is_active'],
                'created_by' => $request->user()?->id,
            ]);

            $coupon->categories()->sync($validated['category_ids'] ?? []);
            $coupon->services()->sync($validated['service_ids'] ?? []);
        });

        return back()->with('success', 'Coupon created.');
    }

    public function update(SaveCouponRequest $request, Coupon $coupon): RedirectResponse
    {
        $validated = $request->validated();

        DB::transaction(function () use ($coupon, $validated): void {
            $coupon->update([
                'code' => $validated['code'],
                'name' => $validated['name'],
                'description' => $validated['description'] ?? null,
                'discount_type' => $validated['discount_type'],
                'discount_value' => $validated['discount_value'],
                'max_discount_amount' => $validated['max_discount_amount'] ?? null,
                'min_booking_amount' => $validated['min_booking_amount'] ?? null,
                'usage_limit_total' => $validated['usage_limit_total'] ?? null,
                'usage_limit_per_user' => $validated['usage_limit_per_user'] ?? null,
                'first_booking_only' => (bool) $validated['first_booking_only'],
                'starts_at' => $validated['starts_at'] ?? null,
                'expires_at' => $validated['expires_at'] ?? null,
                'is_active' => (bool) $validated['is_active'],
            ]);

            $coupon->categories()->sync($validated['category_ids'] ?? []);
            $coupon->services()->sync($validated['service_ids'] ?? []);
        });

        return back()->with('success', 'Coupon updated.');
    }

    public function toggle(Coupon $coupon): RedirectResponse
    {
        Gate::authorize('coupons.manage');

        $coupon->update([
            'is_active' => ! $coupon->is_active,
        ]);

        return back()->with('success', 'Coupon status updated.');
    }

    public function destroy(Coupon $coupon): RedirectResponse
    {
        Gate::authorize('coupons.manage');

        $coupon->delete();

        return back()->with('success', 'Coupon deleted.');
    }
}
