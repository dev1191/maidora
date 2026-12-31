<?php

namespace App\Http\Controllers\Admin;

use App\Domain\Payment\Actions\VerifyAndCapturePaymentAction;
use App\Domain\Payment\Models\Payment;
use App\Enums\PaymentMethod;
use App\Enums\PaymentStatus;
use App\Http\Controllers\Controller;
use App\Queries\PaymentListQuery;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class AdminPaymentController extends Controller
{
    public function index(Request $request, PaymentListQuery $query): Response
    {
        Gate::authorize('payments.view');

        return Inertia::render('admin/payments/index', [
            'payments' => $query->paginate($request, 20),
            'filters' => $query->filters($request, ['search', 'status', 'type', 'date_from', 'date_to']),
            'stats' => [
                'paid_count' => Payment::query()->where('status', PaymentStatus::Paid)->count(),
                'pending_count' => Payment::query()->where('status', PaymentStatus::Pending)->count(),
                'refunded_count' => Payment::query()->whereIn('status', [
                    PaymentStatus::PartiallyRefunded->value,
                    PaymentStatus::Refunded->value,
                ])->count(),
                'bookings_count' => Payment::query()->whereNotNull('booking_id')->count(),
                'servicepacks_count' => Payment::query()
                    ->whereNull('booking_id')
                    ->where('payment_method', PaymentMethod::Pack->value)
                    ->count(),
            ],
        ]);
    }

    public function capture(Payment $payment, VerifyAndCapturePaymentAction $verifyAndCapture): RedirectResponse
    {
        Gate::authorize('payments.view');

        try {
            $verifyAndCapture->execute($payment);
        } catch (ValidationException $e) {
            return back()->with('error', collect($e->errors())->flatten()->first() ?? 'Payment verification failed.');
        }

        return back()->with('success', 'Payment verified with gateway and marked as captured.');
    }
}
