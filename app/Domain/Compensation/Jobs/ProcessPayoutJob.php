<?php

namespace App\Domain\Compensation\Jobs;

use App\Domain\Compensation\Actions\RebuildDailyWorkerEarningStatementAction;
use App\Domain\Compensation\Models\Payout;
use App\Enums\PayoutAccountVerificationStatus;
use App\Enums\PayoutPeriodStatus;
use App\Enums\PayoutStatus;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\DB;

class ProcessPayoutJob implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    public int $tries = 3;

    public function __construct(public readonly int $payoutId) {}

    public function handle(RebuildDailyWorkerEarningStatementAction $rebuildDailyStatement): void
    {
        DB::transaction(function (): void {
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

            $payout->update([
                'status' => PayoutStatus::ExceptionHeld,
                'failure_reason' => 'Manual settlement required: no payout gateway configured.',
                'processed_at' => now(),
            ]);
        });
    }
}
