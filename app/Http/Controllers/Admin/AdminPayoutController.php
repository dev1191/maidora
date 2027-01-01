<?php

namespace App\Http\Controllers\Admin;

use App\Domain\Compensation\Jobs\ProcessPayoutJob;
use App\Domain\Compensation\Models\Payout;
use App\Domain\Compensation\Models\WorkerPayoutAccount;
use App\Enums\PayoutAccountVerificationStatus;
use App\Enums\PayoutStatus;
use App\Http\Controllers\Controller;
use App\Models\User;
use App\Queries\PayoutListQuery;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class AdminPayoutController extends Controller
{
    public function index(Request $request, PayoutListQuery $query): Response
    {
        Gate::authorize('payouts.manage');

        $accounts = WorkerPayoutAccount::query()
            ->with('worker:id,display_name,worker_code')
            ->latest('id')
            ->limit(30)
            ->get()
            ->map(fn (WorkerPayoutAccount $account): array => [
                'id' => $account->id,
                'worker_name' => $account->worker->display_name ?? 'Worker',
                'method' => $account->method->value,
                'provider_code' => $account->provider_code,
                'account_label' => $account->account_label,
                'masked_identifier' => $account->maskedIdentifier(),
                'holder_name' => $account->holder_name,
                'verification_status' => $account->verification_status->value,
            ]);

        return Inertia::render('admin/payouts/index', [
            'payouts' => $query->paginate($request, 20),
            'accounts' => $accounts,
            'statusFilter' => trim((string) $request->string('status', 'all')),
            'statuses' => array_map(fn (PayoutStatus $s): string => $s->value, PayoutStatus::cases()),
        ]);
    }

    public function retry(Payout $payout): RedirectResponse
    {
        Gate::authorize('payouts.manage');

        $payout->update([
            'status' => PayoutStatus::Pending,
            'failure_reason' => null,
        ]);

        ProcessPayoutJob::dispatch($payout->id)->onQueue('payments');

        return back()->with('success', __('messages.payout.queued'));
    }

    public function verifyAccount(Request $request, WorkerPayoutAccount $account): RedirectResponse
    {
        Gate::authorize('payouts.manage');

        /** @var User $actor */
        $actor = $request->user();

        $account->update([
            'verification_status' => PayoutAccountVerificationStatus::Verified,
            'verified_by' => $actor->id,
            'verified_at' => now(),
        ]);

        return back()->with('success', __('messages.payout.account_verified'));
    }
}
