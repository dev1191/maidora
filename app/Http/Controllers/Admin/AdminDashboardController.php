<?php

namespace App\Http\Controllers\Admin;

use App\Domain\Operations\Actions\GetAdminDashboardDataAction;
use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class AdminDashboardController extends Controller
{
    public function __invoke(Request $request, GetAdminDashboardDataAction $action): Response
    {
        Gate::authorize('dashboard.view');

        $zoneId = $request->integer('zone_id') ?: null;

        return Inertia::render('admin/dashboard/index', $action->execute($zoneId));
    }

    public function analytics(Request $request, GetAdminDashboardDataAction $action): Response
    {
        Gate::authorize('dashboard.analytics');

        $zoneId = $request->integer('zone_id') ?: null;
        $days = in_array($request->integer('days'), [7, 30, 90], true)
            ? $request->integer('days')
            : 7;

        $data = $action->execute($zoneId, $days);
        $metrics = $data['metrics'] ?? [];
        $data['metrics'] = array_merge($metrics, [
            'revenueTodayFormatted' => format_money((float) ($metrics['revenueToday'] ?? 0)),
            'payoutsPaidTodayFormatted' => format_money(((float) ($metrics['payoutsPaidToday'] ?? 0)) / 100),
            'pendingPayoutsFormatted' => format_money(((float) ($metrics['pendingPayouts'] ?? 0)) / 100),
            'totalWalletBalanceFormatted' => format_money((float) ($metrics['totalWalletBalance'] ?? 0)),
        ]);

        return Inertia::render('admin/dashboard/analytics', $data);
    }

    public function refresh(Request $request, GetAdminDashboardDataAction $action): RedirectResponse
    {
        $isAnalytics = $request->input('page') === 'analytics';
        Gate::authorize($isAnalytics ? 'dashboard.analytics' : 'dashboard.view');

        $zoneId = $request->integer('zone_id') ?: null;
        $days = in_array($request->integer('days'), [7, 30, 90], true)
            ? $request->integer('days')
            : 7;

        $action->refreshCache($zoneId);

        $redirectRoute = $isAnalytics
            ? 'admin.dashboard.analytics'
            : 'admin.dashboard';

        $params = array_filter([
            'zone_id' => $zoneId,
            'days' => $redirectRoute === 'admin.dashboard.analytics' ? $days : null,
        ]);

        return redirect()
            ->route($redirectRoute, $params)
            ->with('success', __('messages.dashboard.refreshed'));
    }
}
