<?php

namespace App\Http\Controllers\Admin;

use App\Domain\Payment\Actions\CreditCustomerWalletAction;
use App\Domain\Payment\Actions\DebitCustomerWalletAction;
use App\Domain\Payment\Models\CustomerWallet;
use App\Domain\Payment\Models\CustomerWalletTransaction;
use App\Enums\LedgerDirection;
use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class AdminWalletController extends Controller
{
    public function index(): Response
    {
        Gate::authorize('wallets.manage');

        $wallets = CustomerWallet::query()
            ->with('customer:id,name,phone,email')
            ->latest('updated_at')
            ->paginate(20)
            ->withQueryString()
            ->through(fn (CustomerWallet $wallet): array => [
                'id' => $wallet->id,
                'customer_id' => $wallet->customer_id,
                'customer_name' => $wallet->customer?->name ?? $wallet->customer?->phone ?? 'Customer',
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
                'customer_name' => $tx->customer?->name ?? $tx->customer?->phone ?? 'Customer',
                'direction' => $tx->direction->value,
                'amount' => (float) $tx->amount,
                'balance_after' => (float) $tx->balance_after,
                'description' => $tx->description,
                'created_at' => $tx->created_at?->toDateTimeString(),
            ])
            ->all();

        return Inertia::render('admin/wallets/index', [
            'wallets' => $wallets,
            'recentTransactions' => $recentTransactions,
        ]);
    }

    public function adjust(
        Request $request,
        CustomerWallet $wallet,
        CreditCustomerWalletAction $creditWallet,
        DebitCustomerWalletAction $debitWallet,
    ): RedirectResponse {
        Gate::authorize('wallets.manage');

        $validated = $request->validate([
            'direction' => ['required', Rule::enum(LedgerDirection::class)],
            'amount' => ['required', 'numeric', 'min:0.01'],
            'reason' => ['required', 'string', 'max:255'],
        ]);

        /** @var User $admin */
        $admin = $request->user();
        $direction = LedgerDirection::from((string) $validated['direction']);

        if ($direction === LedgerDirection::Credit) {
            $creditWallet->execute(
                customer: $wallet->customer,
                amount: (float) $validated['amount'],
                sourceType: 'manual_adjustment',
                sourceId: $wallet->id,
                description: (string) $validated['reason'],
                actor: $admin,
                currency: $wallet->currency,
            );
        } else {
            $debitWallet->execute(
                customer: $wallet->customer,
                amount: (float) $validated['amount'],
                sourceType: 'manual_adjustment',
                sourceId: $wallet->id,
                description: (string) $validated['reason'],
                actor: $admin,
            );
        }

        activity('wallet')
            ->performedOn($wallet)
            ->causedBy($admin)
            ->withProperties([
                'direction' => $direction->value,
                'amount' => (float) $validated['amount'],
                'reason' => $validated['reason'],
            ])
            ->log('wallet.manual_adjustment');

        return back()->with('success', 'Wallet balance adjusted.');
    }

    public function toggleFreeze(Request $request, CustomerWallet $wallet): RedirectResponse
    {
        Gate::authorize('wallets.manage');

        $validated = $request->validate([
            'reason' => ['nullable', 'string', 'max:255'],
        ]);

        $freeze = ! $wallet->is_frozen;

        $wallet->update([
            'is_frozen' => $freeze,
            'frozen_reason' => $freeze ? ($validated['reason'] ?? 'Frozen by operations') : null,
            'frozen_at' => $freeze ? now() : null,
        ]);

        activity('wallet')
            ->performedOn($wallet)
            ->causedBy($request->user())
            ->withProperties([
                'is_frozen' => $freeze,
                'reason' => $wallet->frozen_reason,
            ])
            ->log($freeze ? 'wallet.frozen' : 'wallet.unfrozen');

        return back()->with('success', $freeze ? 'Wallet frozen.' : 'Wallet unfrozen.');
    }
}
