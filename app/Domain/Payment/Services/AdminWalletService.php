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
use App\Queries\WalletListQuery;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Http\Request;

class AdminWalletService
{
    public function __construct(
        private readonly CreditCustomerWalletAction $creditWallet,
        private readonly DebitCustomerWalletAction $debitWallet,
        private readonly WalletListQuery $walletQuery,
    ) {}

    /**
     * @return array{wallets: LengthAwarePaginator<int, array<string, mixed>>, recentTransactions: array<int, array<string, mixed>>}
     */
    public function listData(Request $request): array
    {
        $wallets = $this->walletQuery->paginate($request, 20);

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
                'created_at' => format_datetime($tx->created_at),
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
            userId: $wallet->customer_id,
            templateKey: $direction === LedgerDirection::Credit
                ? 'wallet.credited_push'
                : 'wallet.debited_push',
            data: [
                'currency' => $wallet->currency,
                'amount' => number_format($amount, 2, '.', ''),
                'reason' => $reason,
            ],
            pushData: [
                'wallet_id' => (string) $wallet->id,
                'direction' => $direction->value,
                'amount' => number_format($amount, 2, '.', ''),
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
