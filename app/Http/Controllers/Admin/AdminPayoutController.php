<?php

namespace App\Http\Controllers\Admin;

use App\Domain\Compensation\Jobs\ProcessPayoutJob;
use App\Domain\Compensation\Models\Payout;
use App\Domain\Compensation\Models\WorkerPayoutAccount;
use App\Enums\PayoutAccountVerificationStatus;
use App\Enums\PayoutStatus;
use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class AdminPayoutController extends Controller
{
    public function index(Request $request): Response
    {
        Gate::authorize('payouts.manage');

        $status = trim((string) $request->string('status', 'all'));

        $payouts = Payout::query()
            ->with(['period:id,code,name', 'worker:id,display_name,worker_code', 'payoutAccount'])
            ->when($status !== '' && $status !== 'all', fn ($query) => $query->where('status', $status))
            ->latest('id')
            ->paginate(20)
            ->withQueryString()
            ->through(fn (Payout $payout): array => [
                'id' => $payout->id,
                'payout_number' => $payout->payout_number,
                'period_code' => $payout->period?->code,
                'worker_name' => $payout->worker?->display_name ?? 'Worker',
                'worker_code' => $payout->worker?->worker_code,
                'method' => $payout->method?->value,
                'masked_account' => $payout->payoutAccount?->maskedIdentifier(),
                'account_verified' => $payout->payoutAccount?->verification_status === PayoutAccountVerificationStatus::Verified,
                'currency' => $payout->currency,
                'gross_minor' => $payout->gross_minor,
                'deduction_minor' => $payout->deduction_minor,
                'net_minor' => $payout->net_minor,
                'status' => $payout->status->value,
                'failure_reason' => $payout->failure_reason,
                'external_reference' => $payout->external_reference,
                'paid_at' => $payout->paid_at?->toIso8601String(),
            ]);

        $accounts = WorkerPayoutAccount::query()
            ->with('worker:id,display_name,worker_code')
            ->latest('id')
            ->limit(30)
            ->get()
            ->map(fn (WorkerPayoutAccount $account): array => [
                'id' => $account->id,
                'worker_name' => $account->worker?->display_name ?? 'Worker',
                'method' => $account->method->value,
                'provider_code' => $account->provider_code,
                'account_label' => $account->account_label,
                'masked_identifier' => $account->maskedIdentifier(),
                'holder_name' => $account->holder_name,
                'verification_status' => $account->verification_status->value,
            ]);

        return Inertia::render('admin/payouts/index', [
            'payouts' => $payouts,
            'accounts' => $accounts,
            'statusFilter' => $status,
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

        return back()->with('success', 'Payout queued for processing.');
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

        return back()->with('success', 'Worker payout account verified.');
    }
}
