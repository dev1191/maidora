<?php

namespace App\Http\Controllers\Admin;

use App\Domain\Booking\Models\BookingItem;
use App\Domain\Catalog\Actions\SaveAddonAction;
use App\Domain\Catalog\Actions\SaveServiceAction;
use App\Domain\Catalog\Actions\SaveServiceCategoryAction;
use App\Domain\Catalog\Actions\SaveServicePackageAction;
use App\Domain\Catalog\Models\Addon;
use App\Domain\Catalog\Models\Service;
use App\Domain\Catalog\Models\ServiceCategory;
use App\Domain\Catalog\Models\ServicePackage;
use App\Domain\Catalog\Queries\CatalogAdminOverviewQuery;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\Catalog\SaveAddonRequest;
use App\Http\Requests\Admin\Catalog\SaveServiceCategoryRequest;
use App\Http\Requests\Admin\Catalog\SaveServicePackageRequest;
use App\Http\Requests\Admin\Catalog\SaveServiceRequest;
use App\Http\Requests\Admin\Catalog\UploadServiceImageRequest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class AdminCatalogController extends Controller
{
    public function index(CatalogAdminOverviewQuery $overviewQuery): Response
    {
        Gate::authorize('catalog.view');

        return Inertia::render('admin/catalog/index', $overviewQuery->execute());
    }

    public function storeCategory(
        SaveServiceCategoryRequest $request,
        SaveServiceCategoryAction $action,
    ): RedirectResponse {
        $action->execute($request->validated(), $request->file('image'));

        return back()->with('success', __('messages.catalog.category_created'));
    }

    public function updateCategory(
        SaveServiceCategoryRequest $request,
        ServiceCategory $category,
        SaveServiceCategoryAction $action,
    ): RedirectResponse {
        $action->execute($request->validated(), $request->file('image'), $category);

        return back()->with('success', __('messages.catalog.category_updated'));
    }

    public function toggleCategory(ServiceCategory $category): RedirectResponse
    {
        Gate::authorize('catalog.manage');
        $category->update(['active' => ! $category->active]);

        return back()->with('success', __('messages.catalog.category_status_updated'));
    }

    public function storeService(
        SaveServiceRequest $request,
        SaveServiceAction $action,
    ): RedirectResponse {
        $action->execute($request->validated(), $request->file('image'));

        return back()->with('success', __('messages.catalog.service_created'));
    }

    public function updateService(
        SaveServiceRequest $request,
        Service $service,
        SaveServiceAction $action,
    ): RedirectResponse {
        $action->execute($request->validated(), $request->file('image'), $service);

        return back()->with('success', __('messages.catalog.service_updated'));
    }

    public function uploadServiceImage(
        UploadServiceImageRequest $request,
        Service $service,
    ): RedirectResponse {
        $service->addMediaFromRequest('image')->toMediaCollection('image');

        return back()->with('success', __('messages.catalog.service_image_updated'));
    }

    public function toggleService(Service $service): RedirectResponse
    {
        Gate::authorize('catalog.manage');
        $service->update(['active' => ! $service->active]);

        return back()->with('success', __('messages.catalog.service_status_updated'));
    }

    public function storePackage(
        SaveServicePackageRequest $request,
        SaveServicePackageAction $action,
    ): RedirectResponse {
        $action->execute($request->validated());

        return back()->with('success', __('messages.catalog.package_created'));
    }

    public function updatePackage(
        SaveServicePackageRequest $request,
        ServicePackage $package,
        SaveServicePackageAction $action,
    ): RedirectResponse {
        $action->execute($request->validated(), $package);

        return back()->with('success', __('messages.catalog.package_updated'));
    }

    public function togglePackage(ServicePackage $package): RedirectResponse
    {
        Gate::authorize('catalog.manage');
        $package->update(['active' => ! $package->active]);

        return back()->with('success', __('messages.catalog.package_status_updated'));
    }

    public function storeAddon(
        SaveAddonRequest $request,
        SaveAddonAction $action,
    ): RedirectResponse {
        $action->execute($request->validated(), $request->file('image'));

        return back()->with('success', __('messages.catalog.addon_created'));
    }

    public function updateAddon(
        SaveAddonRequest $request,
        Addon $addon,
        SaveAddonAction $action,
    ): RedirectResponse {
        $action->execute($request->validated(), $request->file('image'), $addon);

        return back()->with('success', __('messages.catalog.addon_updated'));
    }

    public function toggleAddon(Addon $addon): RedirectResponse
    {
        Gate::authorize('catalog.manage');
        $addon->update(['active' => ! $addon->active]);

        return back()->with('success', __('messages.catalog.addon_status_updated'));
    }

    public function destroyCategory(ServiceCategory $category): RedirectResponse
    {
        Gate::authorize('catalog.manage');

        if ($category->services()->exists()) {
            return back()->with('error', __('messages.catalog.category_cannot_delete'));
        }

        $category->delete();

        return back()->with('success', __('messages.catalog.category_deleted'));
    }

    public function destroyService(Service $service): RedirectResponse
    {
        Gate::authorize('catalog.manage');

        if (BookingItem::query()->where('service_id', $service->id)->exists()) {
            return back()->with('error', __('messages.catalog.service_cannot_delete'));
        }

        $service->delete();

        return back()->with('success', __('messages.catalog.service_deleted'));
    }
}
