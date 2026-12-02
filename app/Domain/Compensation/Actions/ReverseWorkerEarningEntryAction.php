<?php

namespace App\Domain\Compensation\Actions;

use App\Domain\Compensation\Models\WorkerEarningEntry;
use App\Enums\LedgerDirection;
use App\Enums\WorkerEarningSourceType;
use App\Enums\WorkerEarningStatus;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class ReverseWorkerEarningEntryAction
{
    public function __construct(
        private readonly CreateWorkerEarningEntryAction $createEntry,
        private readonly RebuildDailyWorkerEarningStatementAction $rebuildDailyStatement,
    ) {}

    public function execute(WorkerEarningEntry $entry, string $reason): WorkerEarningEntry
    {
        return DB::transaction(function () use ($entry, $reason): WorkerEarningEntry {
            $locked = WorkerEarningEntry::query()
                ->whereKey($entry->id)
                ->lockForUpdate()
                ->firstOrFail();

            if ($locked->direction === LedgerDirection::Debit) {
                throw ValidationException::withMessages([
                    'entry' => 'Reversal entries cannot be reversed again.',
                ]);
            }

            $alreadyReversed = WorkerEarningEntry::query()
                ->where('reversed_entry_id', $locked->id)
                ->first();

            if ($alreadyReversed !== null) {
                return $alreadyReversed;
            }

            $wasAvailable = $locked->status === WorkerEarningStatus::Available;

            if ($wasAvailable) {
                $locked->update(['status' => WorkerEarningStatus::Reversed]);
            }

            $reversalStatus = $wasAvailable
                ? WorkerEarningStatus::Reversed
                : WorkerEarningStatus::Available;

            $reversal = $this->createEntry->execute(
                workerProfileId: $locked->worker_profile_id,
                sourceType: WorkerEarningSourceType::Reversal,
                sourceId: $locked->id,
                direction: LedgerDirection::Debit,
                amountMinor: $locked->amount_minor,
                currency: $locked->currency,
                idempotencyKey: "reversal:{$locked->id}",
                policySnapshot: [
                    'reversed_entry_id' => $locked->id,
                    'original_source_type' => $locked->source_type->value,
                    'original_status' => $locked->status->value,
                    'reason' => $reason,
                ],
                bookingId: $locked->booking_id,
                workerShiftId: $locked->worker_shift_id,
                compensationPlanId: $locked->compensation_plan_id,
                status: $reversalStatus,
                reversedEntryId: $locked->id,
                notes: $reason,
                earnedAt: $locked->earned_at,
            );

            $this->rebuildDailyStatement->execute(
                $locked->worker_profile_id,
                $locked->earned_at,
                $locked->currency,
            );

            return $reversal;
        });
    }
}
