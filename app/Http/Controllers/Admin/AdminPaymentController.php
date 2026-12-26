<?php

namespace App\Http\Controllers\Admin;

use App\Domain\Payment\Actions\CapturePaymentAction;
use App\Domain\Payment\Models\Payment;
use App\Enums\PaymentStatus;
use App\Http\Controllers\Controller;
use App\Queries\PaymentListQuery;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class AdminPaymentController extends Controller
{
    public function index(Request $request, PaymentListQuery $query): Response
    {
        Gate::authorize('payments.view');

        return Inertia::render('admin/payments/index', [
            'payments' => $query->paginate($request, 20),
            'filters' => $query->filters($request, ['search', 'status', 'date_from', 'date_to']),
            'stats' => [
                'paid_count' => Payment::query()->where('status', PaymentStatus::Paid)->count(),
                'pending_count' => Payment::query()->where('status', PaymentStatus::Pending)->count(),
                'refunded_count' => Payment::query()->whereIn('status', [
                    PaymentStatus::PartiallyRefunded->value,
                    PaymentStatus::Refunded->value,
                ])->count(),
            ],
        ]);
    }

    public function capture(Payment $payment, CapturePaymentAction $capturePayment): RedirectResponse
    {
        Gate::authorize('payments.view');

        $capturePayment->execute($payment);

        return back()->with('success', 'Payment marked as captured.');
    }
}
