<?php

namespace App\Http\Controllers\Admin;

use App\Domain\Compensation\Actions\ReverseWorkerEarningEntryAction;
use App\Domain\Compensation\Models\WorkerEarning;
use App\Domain\Compensation\Models\WorkerEarningEntry;
use App\Domain\Zone\Models\ServiceZone;
use App\Exports\WorkerEarningsExport;
use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;
use Maatwebsite\Excel\Facades\Excel;
use Symfony\Component\HttpFoundation\BinaryFileResponse;

class AdminEarningController extends Controller
{
    public function index(Request $request): Response
    {
        Gate::authorize('compensation.manage');

        $period = (string) $request->string('period', 'monthly');
        if (! in_array($period, ['daily', 'weekly', 'monthly', 'all'], true)) {
            $period = 'monthly';
        }

        $search = trim((string) $request->string('search'));
        $zoneId = $request->integer('zone_id');

        $startDate = match ($period) {
            'daily' => now()->startOfDay()->toDateString(),
            'weekly' => now()->startOfWeek()->toDateString(),
            'monthly' => now()->startOfMonth()->toDateString(),
            default => null,
        };

        $baseQuery = WorkerEarning::query()
            ->when($startDate !== null, fn ($q) => $q->where('earning_date', '>=', $startDate))
            ->when($zoneId > 0, fn ($q) => $q->whereHas('worker', fn ($w) => $w->where('home_zone_id', $zoneId)))
            ->when($search !== '', fn ($q) => $q->whereHas('worker', fn ($w) => $w
                ->where('display_name', 'like', "%{$search}%")
                ->orWhere('worker_code', 'like', "%{$search}%")));

        $summary = [
            'gross_minor' => (int) (clone $baseQuery)->sum('gross_minor'),
            'reversal_minor' => (int) (clone $baseQuery)->sum('reversal_minor'),
            'net_minor' => (int) (clone $baseQuery)->sum('net_minor'),
            'paid_minor' => (int) (clone $baseQuery)->sum('paid_minor'),
        ];

        $statements = (clone $baseQuery)
            ->with('worker:id,display_name,worker_code')
            ->latest('earning_date')
            ->paginate(20)
            ->withQueryString()
            ->through(fn (WorkerEarning $statement): array => [
                'id' => $statement->id,
                'worker_name' => $statement->worker->display_name ?? 'Worker',
                'worker_code' => $statement->worker?->worker_code,
                'earning_date' => $statement->earning_date->toDateString(),
                'currency' => $statement->currency,
                'gross_minor' => $statement->gross_minor,
                'reversal_minor' => $statement->reversal_minor,
                'net_minor' => $statement->net_minor,
                'available_minor' => $statement->available_minor,
                'reserved_minor' => $statement->reserved_minor,
                'paid_minor' => $statement->paid_minor,
                'entries_count' => $statement->entries_count,
            ]);

        $entries = WorkerEarningEntry::query()
            ->with('worker:id,display_name,worker_code')
            ->latest('id')
            ->limit(40)
            ->get()
            ->map(fn (WorkerEarningEntry $entry): array => [
                'id' => $entry->id,
                'worker_name' => $entry->worker->display_name ?? 'Worker',
                'source_type' => $entry->source_type->value,
                'source_id' => $entry->source_id,
                'direction' => $entry->direction->value,
                'amount_minor' => $entry->amount_minor,
                'currency' => $entry->currency,
                'status' => $entry->status->value,
                'notes' => $entry->notes,
                'earned_at' => $entry->earned_at->toIso8601String(),
            ]);

        return Inertia::render('admin/earnings/index', [
            'summary' => $summary,
            'statements' => $statements,
            'entries' => $entries,
            'zones' => ServiceZone::query()->orderBy('name')->get(['id', 'name']),
            'filters' => [
                'period' => $period,
                'search' => $search,
                'zone_id' => $zoneId > 0 ? (string) $zoneId : '',
            ],
        ]);
    }

    public function reverse(
        Request $request,
        WorkerEarningEntry $entry,
        ReverseWorkerEarningEntryAction $action,
    ): RedirectResponse {
        Gate::authorize('compensation.manage');

        $validated = $request->validate([
            'reason' => ['required', 'string', 'max:255'],
        ]);

        $action->execute($entry, $validated['reason']);

        return back()->with('success', 'Earning entry reversed and daily statement rebuilt.');
    }

    public function export(Request $request): BinaryFileResponse
    {
        Gate::authorize('compensation.manage');

        $period = (string) $request->string('period', 'monthly');
        $search = trim((string) $request->string('search'));
        $zoneId = $request->integer('zone_id');

        return Excel::download(
            new WorkerEarningsExport($period, $search, $zoneId),
            "worker-earnings-{$period}.xlsx",
        );
    }
}
