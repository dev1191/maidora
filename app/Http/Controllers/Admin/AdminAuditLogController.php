<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Queries\AuditLogListQuery;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;
use Spatie\Activitylog\Models\Activity;

class AdminAuditLogController extends Controller
{
    public function index(Request $request, AuditLogListQuery $query): Response
    {
        Gate::authorize('audit_logs.view');

        $logNames = Activity::query()
            ->whereNotNull('log_name')
            ->distinct()
            ->orderBy('log_name')
            ->pluck('log_name')
            ->values()
            ->all();

        return Inertia::render('admin/audit-logs/index', [
            'logs' => $query->paginate($request, 20),
            'logNames' => $logNames,
            'filters' => $query->filters($request, ['log_name', 'search']),
        ]);
    }
}
