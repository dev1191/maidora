<?php

namespace App\Http\Controllers\Admin;

use App\Exports\BookingsExport;
use App\Exports\CustomersExport;
use App\Exports\PaymentsExport;
use App\Exports\PayoutsExport;
use App\Exports\RefundsExport;
use App\Exports\WorkersExport;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Maatwebsite\Excel\Facades\Excel;
use Symfony\Component\HttpFoundation\BinaryFileResponse;

class AdminExportController extends Controller
{
    public function bookings(Request $request): BinaryFileResponse
    {
        Gate::authorize('bookings.view');
        $type = $request->string('booking_type')->toString() ?: null;

        return Excel::download(new BookingsExport($type), 'bookings.xlsx');
    }

    public function payments(): BinaryFileResponse
    {
        Gate::authorize('payments.view');

        return Excel::download(new PaymentsExport, 'payments.xlsx');
    }

    public function refunds(): BinaryFileResponse
    {
        Gate::authorize('refunds.manage');

        return Excel::download(new RefundsExport, 'refunds.xlsx');
    }

    public function payouts(): BinaryFileResponse
    {
        Gate::authorize('payouts.manage');

        return Excel::download(new PayoutsExport, 'payouts.xlsx');
    }

    public function workers(): BinaryFileResponse
    {
        Gate::authorize('workers.view');

        return Excel::download(new WorkersExport, 'workers.xlsx');
    }

    public function customers(): BinaryFileResponse
    {
        Gate::authorize('customers.view');

        return Excel::download(new CustomersExport, 'customers.xlsx');
    }
}
