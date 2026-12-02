<?php

namespace App\Domain\Payment\Actions;

use App\Domain\Payment\Models\CustomerWallet;
use App\Domain\Payment\Models\CustomerWalletTransaction;
use App\Enums\LedgerDirection;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class DebitCustomerWalletAction
{
    public function execute(
        User $customer,
        float $amount,
        string $sourceType,
        ?int $sourceId = null,
        string $description = 'Wallet debit',
        ?string $idempotencyKey = null,
        ?User $actor = null,
    ): CustomerWalletTransaction {
        if ($amount <= 0) {
            throw ValidationException::withMessages([
                'amount' => ['Debit amount must be greater than zero.'],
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
                throw ValidationException::withMessages([
                    'wallet' => ['Customer wallet has insufficient balance.'],
                ]);
            }

            if ($wallet->is_frozen) {
                throw ValidationException::withMessages([
                    'wallet' => ['Customer wallet is currently frozen.'],
                ]);
            }

            $before = (float) $wallet->balance;
            if ($before + 1e-6 < $amount) {
                throw ValidationException::withMessages([
                    'wallet' => ['Customer wallet has insufficient balance.'],
                ]);
            }

            $after = round($before - $amount, 2);

            $wallet->update([
                'balance' => number_format($after, 2, '.', ''),
            ]);

            return CustomerWalletTransaction::query()->create([
                'wallet_id' => $wallet->id,
                'customer_id' => $customer->id,
                'direction' => LedgerDirection::Debit,
                'amount' => number_format($amount, 2, '.', ''),
                'balance_before' => number_format($before, 2, '.', ''),
                'balance_after' => number_format($after, 2, '.', ''),
                'source_type' => $sourceType,
                'source_id' => $sourceId,
                'idempotency_key' => $idempotencyKey,
                'description' => $description,
                'created_by' => $actor?->id,
            ]);
        });
    }
}
