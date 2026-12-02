<?php

namespace App\Domain\Compensation\Actions;

use App\Domain\Compensation\Jobs\ProcessPayoutJob;
use App\Domain\Compensation\Models\PayoutPeriod;
use App\Enums\PayoutPeriodStatus;
use App\Enums\PayoutStatus;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class ApprovePayoutPeriodAction
{
    public function execute(PayoutPeriod $period, User $approver, bool $dispatchJobs = true): PayoutPeriod
    {
        $approved = DB::transaction(function () use ($period, $approver): PayoutPeriod {
            $locked = PayoutPeriod::query()
                ->whereKey($period->id)
                ->lockForUpdate()
                ->firstOrFail();

            if ($locked->status !== PayoutPeriodStatus::PendingApproval) {
                throw ValidationException::withMessages([
                    'payout_period' => 'Only periods pending approval can be approved.',
                ]);
            }

            $locked->update([
                'status' => PayoutPeriodStatus::Approved,
                'approved_by' => $approver->id,
                'approved_at' => now(),
            ]);

            return $locked->fresh('payouts');
        });

        if ($dispatchJobs) {
            foreach ($approved->payouts as $payout) {
                if ($payout->status === PayoutStatus::Pending) {
                    ProcessPayoutJob::dispatch($payout->id)->onQueue('payments');
                }
            }
        }

        return $approved;
    }
}
