<?php

namespace App\Domain\Payment\Actions;

use App\Domain\Payment\Models\CustomerWallet;
use App\Domain\Payment\Models\CustomerWalletTransaction;
use App\Enums\LedgerDirection;
use App\Jobs\SendTemplatedNotificationJob;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class CreditCustomerWalletAction
{
    public function execute(
        User $customer,
        float $amount,
        string $sourceType,
        ?int $sourceId = null,
        string $description = 'Wallet credit',
        ?string $idempotencyKey = null,
        ?User $actor = null,
        ?string $currency = null,
    ): CustomerWalletTransaction {
        if ($amount <= 0) {
            throw ValidationException::withMessages([
                'amount' => ['Credit amount must be greater than zero.'],
            ]);
        }

        return DB::transaction(function () use (
            $customer,
            $amount,
            $sourceType,
            $sourceId,
            $description,
            $idempotencyKey,
            $actor,
            $currency,
        ): CustomerWalletTransaction {
            if ($idempotencyKey !== null) {
                /** @var CustomerWalletTransaction|null $existing */
                $existing = CustomerWalletTransaction::query()
                    ->where('idempotency_key', $idempotencyKey)
                    ->first();

                if ($existing !== null) {
                    return $existing;
                }
            }

            /** @var CustomerWallet|null $wallet */
            $wallet = CustomerWallet::query()
                ->where('customer_id', $customer->id)
                ->lockForUpdate()
                ->first();

            if ($wallet === null) {
                $wallet = CustomerWallet::query()->create([
                    'customer_id' => $customer->id,
                    'currency' => strtoupper(trim($currency ?? default_currency())),
                    'balance' => '0.00',
                    'is_frozen' => false,
                ]);

                $wallet = CustomerWallet::query()
                    ->whereKey($wallet->id)
                    ->lockForUpdate()
                    ->firstOrFail();
            }

            $before = (float) $wallet->balance;
            $after = round($before + $amount, 2);

            $wallet->update([
                'balance' => number_format($after, 2, '.', ''),
            ]);

            $transaction = CustomerWalletTransaction::query()->create([
                'wallet_id' => $wallet->id,
                'customer_id' => $customer->id,
                'direction' => LedgerDirection::Credit,
                'amount' => number_format($amount, 2, '.', ''),
                'balance_before' => number_format($before, 2, '.', ''),
                'balance_after' => number_format($after, 2, '.', ''),
                'source_type' => $sourceType,
                'source_id' => $sourceId,
                'idempotency_key' => $idempotencyKey,
                'description' => $description,
                'created_by' => $actor?->id,
            ]);

            if (in_array($sourceType, ['booking_cancel_refund', 'service_pack_refund'], true)) {
                $formattedAmount = $wallet->currency.' '.number_format($amount, 2);
                SendTemplatedNotificationJob::dispatch(
                    userId: $customer->id,
                    templateKey: 'wallet.refund_credited_push',
                    data: [
                        'amount' => $formattedAmount,
                        'description' => $description,
                    ],
                    pushData: [
                        'type' => $sourceType,
                        'source_id' => (string) ($sourceId ?? ''),
                    ],
                )->afterCommit();
            }

            return $transaction;
        });
    }
}
