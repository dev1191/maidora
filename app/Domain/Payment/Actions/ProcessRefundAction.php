<?php

namespace App\Domain\Payment\Actions;

use App\Domain\Payment\Models\Payment;
use App\Domain\Payment\Models\Refund;
use App\Domain\Payment\Services\GatewayAdapterResolver;
use App\Enums\LedgerDirection;
use App\Enums\PaymentStatus;
use App\Enums\RefundDestination;
use App\Enums\RefundStatus;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class ProcessRefundAction
{
    public function __construct(
        private readonly GatewayAdapterResolver $adapterResolver,
        private readonly CreditCustomerWalletAction $creditWallet,
        private readonly AppendLedgerEntryAction $appendLedger,
    ) {}

    public function approveAndProcess(
        Refund $refund,
        User $approver,
        ?RefundDestination $destinationOverride = null,
    ): Refund {
        return DB::transaction(function () use ($refund, $approver, $destinationOverride): Refund {
            /** @var Refund $lockedRefund */
            $lockedRefund = Refund::query()
                ->with(['payment', 'customer'])
                ->whereKey($refund->id)
                ->lockForUpdate()
                ->firstOrFail();

            if ($lockedRefund->status === RefundStatus::Processed) {
                return $lockedRefund;
            }

            if ($lockedRefund->status !== RefundStatus::Pending) {
                throw ValidationException::withMessages([
                    'refund' => ['Only pending refunds can be approved and processed.'],
                ]);
            }

            /** @var Payment $lockedPayment */
            $lockedPayment = Payment::query()
                ->whereKey($lockedRefund->payment_id)
                ->lockForUpdate()
                ->firstOrFail();

            $destination = $destinationOverride ?? $lockedRefund->destination;
            $refundAmount = (float) $lockedRefund->amount;
            $remaining = round((float) $lockedPayment->amount - (float) $lockedPayment->refunded_amount, 2);

            if ($refundAmount > $remaining + 1e-6) {
                throw ValidationException::withMessages([
                    'amount' => ['Refund exceeds remaining refundable amount on payment.'],
                ]);
            }

            $providerRefundId = null;

            if ($destination === RefundDestination::CustomerWallet) {
                $this->creditWallet->execute(
                    customer: $lockedRefund->customer,
                    amount: $refundAmount,
                    sourceType: 'refund',
                    sourceId: $lockedRefund->id,
                    description: "Refund {$lockedRefund->refund_reference}",
                    idempotencyKey: "wallet-refund-{$lockedRefund->id}",
                    actor: $approver,
                    currency: $lockedRefund->currency,
                );
            } else {
                $adapter = $this->adapterResolver->resolve($lockedPayment->provider);
                $gatewayResult = $adapter->refund($lockedPayment, $lockedRefund);
                $providerRefundId = $gatewayResult['provider_refund_id'];
            }

            $newRefundedTotal = round((float) $lockedPayment->refunded_amount + $refundAmount, 2);
            $fullyRefunded = $newRefundedTotal + 1e-6 >= (float) $lockedPayment->amount;

            $lockedPayment->update([
                'refunded_amount' => number_format($newRefundedTotal, 2, '.', ''),
                'status' => $fullyRefunded ? PaymentStatus::Refunded : PaymentStatus::PartiallyRefunded,
            ]);

            $lockedRefund->update([
                'destination' => $destination,
                'status' => RefundStatus::Processed,
                'approved_by' => $approver->id,
                'approved_at' => now(),
                'processed_at' => now(),
                'provider_refund_id' => $providerRefundId,
            ]);

            $this->appendLedger->execute(
                accountCode: $destination === RefundDestination::CustomerWallet
                    ? 'customer_wallet_liability'
                    : 'gateway_refund_payable',
                direction: LedgerDirection::Debit,
                amount: $refundAmount,
                currency: $lockedRefund->currency,
                description: "Refund processed ({$lockedRefund->refund_reference})",
                bookingId: $lockedRefund->booking_id,
                paymentId: $lockedRefund->payment_id,
                refundId: $lockedRefund->id,
                idempotencyKey: "ledger-refund-{$lockedRefund->id}",
            );

            return $lockedRefund->fresh();
        });
    }

    public function reject(Refund $refund, User $reviewer, string $rejectionReason): Refund
    {
        return DB::transaction(function () use ($refund, $reviewer, $rejectionReason): Refund {
            /** @var Refund $locked */
            $locked = Refund::query()->whereKey($refund->id)->lockForUpdate()->firstOrFail();

            if ($locked->status !== RefundStatus::Pending) {
                throw ValidationException::withMessages([
                    'refund' => ['Only pending refunds can be rejected.'],
                ]);
            }

            $locked->update([
                'status' => RefundStatus::Rejected,
                'approved_by' => $reviewer->id,
                'rejection_reason' => trim($rejectionReason),
            ]);

            return $locked->fresh();
        });
    }
}
