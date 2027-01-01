<?php

namespace App\Http\Controllers\Admin;

use App\Domain\Catalog\Models\Coupon;
use App\Domain\Catalog\Services\AdminCouponService;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\Catalog\SaveCouponRequest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class AdminCouponController extends Controller
{
    public function __construct(
        private readonly AdminCouponService $couponService,
    ) {}

    public function index(): Response
    {
        Gate::authorize('coupons.view');

        return Inertia::render('admin/coupons/index', $this->couponService->indexData());
    }

    public function store(SaveCouponRequest $request): RedirectResponse
    {
        $this->couponService->create($request->validated(), $request->user()?->id);

        return back()->with('success', __('messages.coupon.created'));
    }

    public function update(SaveCouponRequest $request, Coupon $coupon): RedirectResponse
    {
        $this->couponService->update($coupon, $request->validated());

        return back()->with('success', __('messages.coupon.updated'));
    }

    public function toggle(Coupon $coupon): RedirectResponse
    {
        Gate::authorize('coupons.manage');

        $this->couponService->toggle($coupon);

        return back()->with('success', __('messages.coupon.status_updated'));
    }

    public function destroy(Coupon $coupon): RedirectResponse
    {
        Gate::authorize('coupons.manage');

        $this->couponService->delete($coupon);

        return back()->with('success', __('messages.coupon.deleted'));
    }
}
