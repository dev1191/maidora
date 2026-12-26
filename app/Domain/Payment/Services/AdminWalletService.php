<?php

declare(strict_types=1);

namespace App\Domain\Payment\Services;

use App\Domain\Payment\Actions\CreditCustomerWalletAction;
use App\Domain\Payment\Actions\DebitCustomerWalletAction;
use App\Domain\Payment\Models\CustomerWallet;
use App\Domain\Payment\Models\CustomerWalletTransaction;
use App\Enums\LedgerDirection;
use App\Jobs\SendTemplatedNotificationJob;
use App\Models\User;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

class AdminWalletService
{
    public function __construct(
        private readonly CreditCustomerWalletAction $creditWallet,
        private readonly DebitCustomerWalletAction $debitWallet,
    ) {}

    /**
     * @return array{wallets: LengthAwarePaginator<int, array<string, mixed>>, recentTransactions: array<int, array<string, mixed>>}
     */
    public function listData(): array
    {
        $wallets = CustomerWallet::query()
            ->with('customer:id,name,phone,email')
            ->latest('updated_at')
            ->paginate(20)
            ->withQueryString()
            ->through(fn (CustomerWallet $wallet): array => [
                'id' => $wallet->id,
                'customer_id' => $wallet->customer_id,
                'customer_name' => $wallet->customer->name ?? $wallet->customer->phone ?? 'Customer',
                'customer_phone' => $wallet->customer?->phone,
                'currency' => $wallet->currency,
                'balance' => (float) $wallet->balance,
                'is_frozen' => $wallet->is_frozen,
                'frozen_reason' => $wallet->frozen_reason,
            ]);

        $recentTransactions = CustomerWalletTransaction::query()
            ->with('customer:id,name,phone')
            ->latest('id')
            ->limit(25)
            ->get()
            ->map(fn (CustomerWalletTransaction $tx): array => [
                'id' => $tx->id,
                'customer_name' => $tx->customer->name ?? $tx->customer->phone ?? 'Customer',
                'direction' => $tx->direction->value,
                'amount' => (float) $tx->amount,
                'balance_after' => (float) $tx->balance_after,
                'description' => $tx->description,
                'created_at' => $tx->created_at?->toDateTimeString(),
            ])
            ->all();

        return [
            'wallets' => $wallets,
            'recentTransactions' => $recentTransactions,
        ];
    }

    public function adjust(
        CustomerWallet $wallet,
        User $admin,
        LedgerDirection $direction,
        float $amount,
        string $reason,
    ): void {
        if ($direction === LedgerDirection::Credit) {
            $this->creditWallet->execute(
                customer: $wallet->customer,
                amount: $amount,
                sourceType: 'manual_adjustment',
                sourceId: $wallet->id,
                description: $reason,
                actor: $admin,
                currency: $wallet->currency,
            );
        } else {
            $this->debitWallet->execute(
                customer: $wallet->customer,
                amount: $amount,
                sourceType: 'manual_adjustment',
                sourceId: $wallet->id,
                description: $reason,
                actor: $admin,
            );
        }

        activity('wallet')
            ->performedOn($wallet)
            ->causedBy($admin)
            ->withProperties([
                'direction' => $direction->value,
                'amount' => $amount,
                'reason' => $reason,
            ])
            ->log('wallet.manual_adjustment');

        SendTemplatedNotificationJob::dispatch(
            templateKey: $direction === LedgerDirection::Credit
                ? 'wallet.credited_push'
                : 'wallet.debited_push',
            userId: $wallet->customer_id,
            variables: [
                'currency' => $wallet->currency,
                'amount' => number_format($amount, 2, '.', ''),
                'reason' => $reason,
            ],
        );
    }

    public function toggleFreeze(CustomerWallet $wallet, User $admin, ?string $reason = null): bool
    {
        $freeze = ! $wallet->is_frozen;

        $wallet->update([
            'is_frozen' => $freeze,
            'frozen_reason' => $freeze ? ($reason ?? 'Frozen by operations') : null,
            'frozen_at' => $freeze ? now() : null,
        ]);

        activity('wallet')
            ->performedOn($wallet)
            ->causedBy($admin)
            ->withProperties([
                'is_frozen' => $freeze,
                'reason' => $wallet->frozen_reason,
            ])
            ->log($freeze ? 'wallet.frozen' : 'wallet.unfrozen');

        return $freeze;
    }
}
