<?php

namespace App\Http\Controllers\Admin;

use App\Domain\Compensation\Actions\ReverseWorkerEarningEntryAction;
use App\Domain\Compensation\Models\WorkerEarning;
use App\Domain\Compensation\Models\WorkerEarningEntry;
use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class AdminEarningController extends Controller
{
    public function index(): Response
    {
        Gate::authorize('compensation.manage');

        $statements = WorkerEarning::query()
            ->with('worker:id,display_name,worker_code')
            ->latest('earning_date')
            ->paginate(20)
            ->through(fn (WorkerEarning $statement): array => [
                'id' => $statement->id,
                'worker_name' => $statement->worker?->display_name ?? 'Worker',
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
                'worker_name' => $entry->worker?->display_name ?? 'Worker',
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
            'statements' => $statements,
            'entries' => $entries,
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
}
