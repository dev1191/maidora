<?php

namespace App\Http\Controllers\Admin;

use App\Domain\Payment\Models\CustomerWallet;
use App\Domain\Payment\Services\AdminWalletService;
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
    public function __construct(
        private readonly AdminWalletService $walletService,
    ) {}

    public function index(Request $request): Response
    {
        Gate::authorize('wallets.manage');

        return Inertia::render('admin/wallets/index', $this->walletService->listData($request));
    }

    public function adjust(Request $request, CustomerWallet $wallet): RedirectResponse
    {
        Gate::authorize('wallets.manage');

        $validated = $request->validate([
            'direction' => ['required', Rule::enum(LedgerDirection::class)],
            'amount' => ['required', 'numeric', 'min:0.01'],
            'reason' => ['required', 'string', 'max:255'],
        ]);

        /** @var User $admin */
        $admin = $request->user();

        $this->walletService->adjust(
            wallet: $wallet,
            admin: $admin,
            direction: LedgerDirection::from((string) $validated['direction']),
            amount: (float) $validated['amount'],
            reason: (string) $validated['reason'],
        );

        return back()->with('success', __('messages.wallet.adjusted'));
    }

    public function toggleFreeze(Request $request, CustomerWallet $wallet): RedirectResponse
    {
        Gate::authorize('wallets.manage');

        $validated = $request->validate([
            'reason' => ['nullable', 'string', 'max:255'],
        ]);

        /** @var User $admin */
        $admin = $request->user();

        $frozen = $this->walletService->toggleFreeze(
            wallet: $wallet,
            admin: $admin,
            reason: $validated['reason'] ?? null,
        );

        return back()->with('success', $frozen ? 'Wallet frozen.' : 'Wallet unfrozen.');
    }
}
