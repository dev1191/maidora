<?php

namespace App\Http\Controllers\Admin;

use App\Domain\Payment\Actions\CapturePaymentAction;
use App\Domain\Payment\Models\Payment;
use App\Enums\PaymentStatus;
use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class AdminPaymentController extends Controller
{
    public function index(Request $request): Response
    {
        Gate::authorize('payments.view');

        $status = trim((string) $request->string('status', 'all'));

        $payments = Payment::query()
            ->with(['booking:id,booking_number,status', 'customer:id,name,phone'])
            ->when($status !== '' && $status !== 'all', fn ($query) => $query->where('status', $status))
            ->latest('id')
            ->paginate(20)
            ->withQueryString()
            ->through(fn (Payment $payment): array => [
                'id' => $payment->id,
                'payment_reference' => $payment->payment_reference,
                'booking_id' => $payment->booking_id,
                'booking_number' => $payment->booking?->booking_number,
                'booking_status' => $payment->booking?->status->value,
                'customer_name' => $payment->customer?->name ?? $payment->customer?->phone ?? 'Customer',
                'payment_method' => $payment->payment_method->value,
                'provider' => $payment->provider,
                'amount' => (float) $payment->amount,
                'refunded_amount' => (float) $payment->refunded_amount,
                'currency' => $payment->currency,
                'status' => $payment->status->value,
                'paid_at' => $payment->paid_at?->toIso8601String(),
                'created_at' => $payment->created_at?->toDateTimeString(),
            ]);

        return Inertia::render('admin/payments/index', [
            'payments' => $payments,
            'filters' => [
                'status' => $status,
            ],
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
