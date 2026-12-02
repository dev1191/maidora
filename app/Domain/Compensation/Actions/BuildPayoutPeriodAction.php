<?php

namespace App\Domain\Compensation\Actions;

use App\Domain\Compensation\Models\Payout;
use App\Domain\Compensation\Models\PayoutItem;
use App\Domain\Compensation\Models\PayoutPeriod;
use App\Domain\Compensation\Models\WorkerEarningEntry;
use App\Domain\Compensation\Models\WorkerPayoutAccount;
use App\Enums\LedgerDirection;
use App\Enums\PayoutAccountVerificationStatus;
use App\Enums\PayoutPeriodStatus;
use App\Enums\PayoutStatus;
use App\Enums\WorkerEarningStatus;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class BuildPayoutPeriodAction
{
    public function __construct(
        private readonly RebuildDailyWorkerEarningStatementAction $rebuildDailyStatement,
    ) {}

    public function execute(PayoutPeriod $period): PayoutPeriod
    {
        return DB::transaction(function () use ($period): PayoutPeriod {
            $lockedPeriod = PayoutPeriod::query()
                ->whereKey($period->id)
                ->lockForUpdate()
                ->firstOrFail();

            if ($lockedPeriod->status !== PayoutPeriodStatus::Open) {
                throw ValidationException::withMessages([
                    'payout_period' => 'Only open payout periods can be calculated.',
                ]);
            }

            $lockedPeriod->update(['status' => PayoutPeriodStatus::Calculating]);

            $entriesQuery = WorkerEarningEntry::query()
                ->where('status', WorkerEarningStatus::Available)
                ->where('currency', $lockedPeriod->currency)
                ->whereBetween('earned_at', [
                    $lockedPeriod->period_start_date->copy()->startOfDay()->utc(),
                    $lockedPeriod->period_end_date->copy()->endOfDay()->utc(),
                ])
                ->lockForUpdate();

            if ($lockedPeriod->zone_id !== null) {
                $entriesQuery->whereHas('worker', fn ($q) => $q->where('home_zone_id', $lockedPeriod->zone_id));
            }

            $entries = $entriesQuery->get();
            $grouped = $entries->groupBy('worker_profile_id');

            $totalWorkers = 0;
            $totalGrossMinor = 0;
            $totalNetMinor = 0;
            $exceptionCount = 0;
            $rebuildKeys = [];

            foreach ($grouped as $workerId => $workerEntries) {
                $grossMinor = 0;
                $deductionMinor = 0;

                foreach ($workerEntries as $entry) {
                    if ($entry->direction === LedgerDirection::Credit) {
                        $grossMinor += $entry->amount_minor;
                    } else {
                        $deductionMinor += $entry->amount_minor;
                    }
                }

                $netMinor = max(0, $grossMinor - $deductionMinor);
                if ($netMinor === 0 && $grossMinor === 0) {
                    continue;
                }

                $account = WorkerPayoutAccount::query()
                    ->where('worker_profile_id', $workerId)
                    ->where('active', true)
                    ->orderByDesc('is_default')
                    ->orderByDesc('id')
                    ->first();

                $hasVerifiedAccount = $account !== null
                    && $account->verification_status === PayoutAccountVerificationStatus::Verified;

                $payoutStatus = $hasVerifiedAccount
                    ? PayoutStatus::Pending
                    : PayoutStatus::ExceptionHeld;

                $failureReason = $hasVerifiedAccount
                    ? null
                    : ($account === null ? 'No active payout account on file.' : 'Payout account is not verified.');

                if (! $hasVerifiedAccount) {
                    $exceptionCount++;
                }

                $payout = Payout::query()->create([
                    'payout_number' => 'PAY-'.now()->format('Ymd').'-'.strtoupper(Str::random(6)),
                    'payout_period_id' => $lockedPeriod->id,
                    'worker_profile_id' => $workerId,
                    'worker_payout_account_id' => $account?->id,
                    'method' => $account?->method,
                    'currency' => $lockedPeriod->currency,
                    'gross_minor' => $grossMinor,
                    'deduction_minor' => $deductionMinor,
                    'net_minor' => $netMinor,
                    'status' => $payoutStatus,
                    'failure_reason' => $failureReason,
                ]);

                foreach ($workerEntries as $entry) {
                    $signedAmount = $entry->direction === LedgerDirection::Credit
                        ? $entry->amount_minor
                        : -$entry->amount_minor;

                    PayoutItem::query()->create([
                        'payout_id' => $payout->id,
                        'worker_earning_entry_id' => $entry->id,
                        'amount_minor' => $signedAmount,
                        'currency' => $entry->currency,
                        'description' => $entry->notes,
                    ]);

                    $entry->update(['status' => WorkerEarningStatus::Reserved]);

                    $dateKey = $entry->earned_at->toDateString();
                    $rebuildKeys["{$workerId}:{$dateKey}:{$entry->currency}"] = [
                        'worker_id' => (int) $workerId,
                        'date' => $dateKey,
                        'currency' => $entry->currency,
                    ];
                }

                $totalWorkers++;
                $totalGrossMinor += $grossMinor;
                $totalNetMinor += $netMinor;
            }

            foreach ($rebuildKeys as $key) {
                $this->rebuildDailyStatement->execute(
                    $key['worker_id'],
                    $key['date'],
                    $key['currency'],
                );
            }

            $lockedPeriod->update([
                'status' => PayoutPeriodStatus::PendingApproval,
                'total_workers' => $totalWorkers,
                'total_gross_minor' => $totalGrossMinor,
                'total_net_minor' => $totalNetMinor,
                'exception_count' => $exceptionCount,
                'calculated_at' => now(),
            ]);

            return $lockedPeriod->fresh(['payouts.worker', 'payouts.payoutAccount']);
        });
    }
}
