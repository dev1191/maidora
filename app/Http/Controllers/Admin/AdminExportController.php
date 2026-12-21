<?php

namespace App\Http\Controllers\Admin;

use App\Exports\BookingsExport;
use App\Exports\CustomersExport;
use App\Exports\PaymentsExport;
use App\Exports\PayoutsExport;
use App\Exports\RefundsExport;
use App\Exports\WorkersExport;
use App\Http\Controllers\Controller;
use App\Notifications\ExportReadyNotification;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\URL;
use Maatwebsite\Excel\Concerns\Export;
use Maatwebsite\Excel\Facades\Excel;
use Symfony\Component\HttpFoundation\StreamedResponse;

class AdminExportController extends Controller
{
    public function bookings(Request $request): RedirectResponse
    {
        Gate::authorize('bookings.view');
        $type = $request->string('booking_type')->toString() ?: null;

        return $this->queueExport($request, new BookingsExport($type), 'bookings');
    }

    public function payments(Request $request): RedirectResponse
    {
        Gate::authorize('payments.view');

        return $this->queueExport($request, new PaymentsExport, 'payments');
    }

    public function refunds(Request $request): RedirectResponse
    {
        Gate::authorize('refunds.manage');

        return $this->queueExport($request, new RefundsExport, 'refunds');
    }

    public function payouts(Request $request): RedirectResponse
    {
        Gate::authorize('payouts.manage');

        return $this->queueExport($request, new PayoutsExport, 'payouts');
    }

    public function workers(Request $request): RedirectResponse
    {
        Gate::authorize('workers.view');

        return $this->queueExport($request, new WorkersExport, 'workers');
    }

    public function customers(Request $request): RedirectResponse
    {
        Gate::authorize('customers.view');

        return $this->queueExport($request, new CustomersExport, 'customers');
    }

    public function download(Request $request, string $filename): StreamedResponse
    {
        abort_unless($request->hasValidSignature(), 403);

        $safeName = basename($filename);
        $path = "exports/{$safeName}";

        abort_unless(Storage::disk('local')->exists($path), 404);

        return Storage::disk('local')->download($path, $safeName);
    }

    private function queueExport(Request $request, object $export, string $prefix): RedirectResponse
    {
        $filename = "{$prefix}-".now()->format('Ymd-His').'.xlsx';
        $path = "exports/{$filename}";
        $user = $request->user();

        /** @var Export $export */
        Excel::queue($export, $path, 'local')->chain([
            function () use ($user, $filename): void {
                $downloadUrl = URL::temporarySignedRoute(
                    'admin.exports.download',
                    now()->addHours(24),
                    ['filename' => $filename],
                );

                $user?->notify(new ExportReadyNotification(
                    filename: $filename,
                    downloadUrl: $downloadUrl,
                ));
            },
        ]);

        return back()->with('success', 'Export queued. You will be notified when it is ready.');
    }
}
