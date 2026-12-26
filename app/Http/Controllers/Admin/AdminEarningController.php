<?php

namespace App\Http\Controllers\Admin;

use App\Domain\Compensation\Actions\ReverseWorkerEarningEntryAction;
use App\Domain\Compensation\Models\WorkerEarningEntry;
use App\Domain\Compensation\Services\AdminEarningService;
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
    public function __construct(
        private readonly AdminEarningService $earningService,
    ) {}

    public function index(Request $request): Response
    {
        Gate::authorize('compensation.manage');

        return Inertia::render('admin/earnings/index', $this->earningService->indexData($request));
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
