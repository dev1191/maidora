<?php

namespace App\Http\Controllers\Admin;

use App\Domain\Operations\Actions\GetAdminDashboardDataAction;
use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class AdminDashboardController extends Controller
{
    public function __invoke(GetAdminDashboardDataAction $action): Response
    {
        Gate::authorize('dashboard.view');

        return Inertia::render('admin/dashboard/index', $action->execute());
    }

    public function refresh(GetAdminDashboardDataAction $action): RedirectResponse
    {
        Gate::authorize('dashboard.view');

        $action->refreshCache();

        return redirect()->route('admin.dashboard')->with('success', 'Dashboard metrics refreshed.');
    }
}
