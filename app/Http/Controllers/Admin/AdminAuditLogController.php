<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;
use Spatie\Activitylog\Models\Activity;

class AdminAuditLogController extends Controller
{
    public function index(Request $request): Response
    {
        Gate::authorize('audit_logs.view');

        $logName = trim((string) $request->string('log_name'));
        $search = trim((string) $request->string('search'));

        $logs = Activity::query()
            ->with('causer')
            ->when($logName !== '', fn ($query) => $query->where('log_name', $logName))
            ->when($search !== '', function ($query) use ($search): void {
                $query->where('description', 'like', "%{$search}%");
            })
            ->latest('id')
            ->paginate(20)
            ->withQueryString()
            ->through(function (Activity $activity): array {
                $causer = $activity->causer;

                return [
                    'id' => $activity->id,
                    'log_name' => $activity->log_name,
                    'event' => $activity->event,
                    'description' => $activity->description,
                    'causer_name' => $causer instanceof User ? ($causer->name ?? $causer->email) : 'System',
                    'subject_type' => $activity->subject_type ? class_basename($activity->subject_type) : null,
                    'subject_id' => $activity->subject_id,
                    'properties' => $activity->properties->toArray(),
                    'attribute_changes' => $activity->attribute_changes->toArray(),
                    'created_at' => $activity->created_at?->toIso8601String(),
                ];
            });

        $logNames = Activity::query()
            ->whereNotNull('log_name')
            ->distinct()
            ->orderBy('log_name')
            ->pluck('log_name')
            ->values()
            ->all();

        return Inertia::render('admin/audit-logs/index', [
            'logs' => $logs,
            'logNames' => $logNames,
            'filters' => [
                'log_name' => $logName,
                'search' => $search,
            ],
        ]);
    }
}
