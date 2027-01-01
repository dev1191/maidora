<?php

namespace App\Http\Controllers\Admin;

use App\Domain\Payment\Actions\CreateRefundAction;
use App\Domain\Payment\Actions\ProcessRefundAction;
use App\Domain\Payment\Models\Payment;
use App\Domain\Payment\Models\Refund;
use App\Enums\PaymentStatus;
use App\Enums\RefundDestination;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StoreRefundRequest;
use App\Models\User;
use App\Queries\RefundListQuery;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class AdminRefundController extends Controller
{
    public function index(Request $request, RefundListQuery $query): Response
    {
        Gate::authorize('refunds.manage');

        $refundablePayments = Payment::query()
            ->with(['booking:id,booking_number', 'customer:id,name,phone'])
            ->whereIn('status', [
                PaymentStatus::Paid->value,
                PaymentStatus::PartiallyRefunded->value,
            ])
            ->latest('id')
            ->limit(25)
            ->get()
            ->map(fn (Payment $payment): array => [
                'id' => $payment->id,
                'payment_reference' => $payment->payment_reference,
                'booking_number' => $payment->booking?->booking_number,
                'customer_name' => $payment->customer->name ?? $payment->customer->phone ?? 'Customer',
                'remaining_amount' => round((float) $payment->amount - (float) $payment->refunded_amount, 2),
                'currency' => $payment->currency,
            ])
            ->values()
            ->all();

        return Inertia::render('admin/refunds/index', [
            'refunds' => $query->paginate($request, 20),
            'refundablePayments' => $refundablePayments,
            'filters' => $query->filters($request, ['status']),
        ]);
    }

    public function store(StoreRefundRequest $request, CreateRefundAction $createRefund): RedirectResponse
    {
        $validated = $request->validated();

        /** @var Payment $payment */
        $payment = Payment::query()->findOrFail((int) $validated['payment_id']);
        /** @var User $admin */
        $admin = $request->user();

        $createRefund->execute(
            payment: $payment,
            amount: (float) $validated['amount'],
            destination: RefundDestination::from((string) $validated['destination']),
            reason: (string) $validated['reason'],
            requestedBy: $admin,
        );

        return back()->with('success', __('messages.refund.created'));
    }

    public function approve(
        Request $request,
        Refund $refund,
        ProcessRefundAction $processRefund,
    ): RedirectResponse {
        Gate::authorize('refunds.manage');

        $validated = $request->validate([
            'destination' => ['nullable', Rule::enum(RefundDestination::class)],
        ]);

        /** @var User $admin */
        $admin = $request->user();
        $destination = isset($validated['destination'])
            ? RefundDestination::from((string) $validated['destination'])
            : null;

        $processRefund->approveAndProcess($refund, $admin, $destination);

        return back()->with('success', __('messages.refund.approved'));
    }

    public function reject(
        Request $request,
        Refund $refund,
        ProcessRefundAction $processRefund,
    ): RedirectResponse {
        Gate::authorize('refunds.manage');

        $validated = $request->validate([
            'rejection_reason' => ['required', 'string', 'max:255'],
        ]);

        /** @var User $admin */
        $admin = $request->user();
        $processRefund->reject($refund, $admin, (string) $validated['rejection_reason']);

        return back()->with('success', __('messages.refund.rejected'));
    }
}
