<?php

namespace App\Domain\Compensation\Jobs;

use App\Domain\Compensation\Actions\RebuildDailyWorkerEarningStatementAction;
use App\Domain\Compensation\Models\Payout;
use App\Domain\Compensation\Models\PayoutReconciliation;
use App\Enums\PayoutAccountVerificationStatus;
use App\Enums\PayoutPeriodStatus;
use App\Enums\PayoutStatus;
use App\Enums\WorkerEarningStatus;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class ProcessPayoutJob implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    public int $tries = 3;

    public function __construct(public readonly int $payoutId) {}

    public function handle(RebuildDailyWorkerEarningStatementAction $rebuildDailyStatement): void
    {
        DB::transaction(function () use ($rebuildDailyStatement): void {
            $payout = Payout::query()
                ->with(['period', 'payoutAccount', 'items.earningEntry'])
                ->whereKey($this->payoutId)
                ->lockForUpdate()
                ->first();

            if ($payout === null) {
                return;
            }

            if ($payout->status === PayoutStatus::Paid) {
                return;
            }

            if (! in_array($payout->period->status, [PayoutPeriodStatus::Approved, PayoutPeriodStatus::Processing], true)) {
                return;
            }

            $account = $payout->payoutAccount;
            if ($account === null || $account->verification_status !== PayoutAccountVerificationStatus::Verified) {
                $payout->update([
                    'status' => PayoutStatus::ExceptionHeld,
                    'failure_reason' => 'Missing or unverified payout account.',
                    'processed_at' => now(),
                ]);

                return;
            }

            $externalRef = 'PTR-'.strtoupper(Str::random(10));

            $payout->update([
                'status' => PayoutStatus::Paid,
                'external_reference' => $externalRef,
                'failure_reason' => null,
                'processed_at' => now(),
                'paid_at' => now(),
            ]);

            $rebuildKeys = [];
            foreach ($payout->items as $item) {
                $entry = $item->earningEntry;
                if ($entry !== null && $entry->status === WorkerEarningStatus::Reserved) {
                    $entry->update(['status' => WorkerEarningStatus::Paid]);
                    $dateKey = $entry->earned_at->toDateString();
                    $rebuildKeys["{$entry->worker_profile_id}:{$dateKey}:{$entry->currency}"] = [
                        'worker_id' => $entry->worker_profile_id,
                        'date' => $dateKey,
                        'currency' => $entry->currency,
                    ];
                }
            }

            foreach ($rebuildKeys as $key) {
                $rebuildDailyStatement->execute($key['worker_id'], $key['date'], $key['currency']);
            }

            PayoutReconciliation::query()->create([
                'payout_id' => $payout->id,
                'provider' => $account->provider_code ?: ($account->method?->value ?? 'manual'),
                'external_reference' => $externalRef,
                'status' => 'settled',
                'settled_minor' => $payout->net_minor,
                'raw_payload' => [
                    'payout_number' => $payout->payout_number,
                    'account_last4' => $account->account_last4,
                ],
                'reconciled_at' => now(),
            ]);
        });
    }
}
