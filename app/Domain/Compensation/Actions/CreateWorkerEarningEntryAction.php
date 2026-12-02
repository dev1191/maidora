<?php

namespace App\Domain\Compensation\Actions;

use App\Domain\Compensation\Models\WorkerEarningEntry;
use App\Enums\LedgerDirection;
use App\Enums\WorkerEarningSourceType;
use App\Enums\WorkerEarningStatus;
use Carbon\CarbonInterface;
use Illuminate\Support\Facades\DB;
use InvalidArgumentException;

class CreateWorkerEarningEntryAction
{
    public function __construct(
        private readonly RebuildDailyWorkerEarningStatementAction $rebuildDailyStatement,
    ) {}

    /**
     * @param  array<string, mixed>  $policySnapshot
     */
    public function execute(
        int $workerProfileId,
        WorkerEarningSourceType $sourceType,
        int $sourceId,
        LedgerDirection $direction,
        int $amountMinor,
        string $currency,
        string $idempotencyKey,
        array $policySnapshot,
        ?int $bookingId = null,
        ?int $workerShiftId = null,
        ?int $compensationPlanId = null,
        WorkerEarningStatus $status = WorkerEarningStatus::Available,
        ?int $reversedEntryId = null,
        ?string $notes = null,
        ?CarbonInterface $earnedAt = null,
    ): WorkerEarningEntry {
        if ($amountMinor <= 0) {
            throw new InvalidArgumentException('Worker earning entry amount_minor must be positive.');
        }

        $effectiveAt = ($earnedAt ?? now())->utc();

        $entry = DB::transaction(function () use (
            $workerProfileId,
            $sourceType,
            $sourceId,
            $direction,
            $amountMinor,
            $currency,
            $idempotencyKey,
            $policySnapshot,
            $bookingId,
            $workerShiftId,
            $compensationPlanId,
            $status,
            $reversedEntryId,
            $notes,
            $effectiveAt,
        ): WorkerEarningEntry {
            $existing = WorkerEarningEntry::query()
                ->where('idempotency_key', $idempotencyKey)
                ->lockForUpdate()
                ->first();

            if ($existing !== null) {
                return $existing;
            }

            return WorkerEarningEntry::query()->create([
                'worker_profile_id' => $workerProfileId,
                'source_type' => $sourceType,
                'source_id' => $sourceId,
                'booking_id' => $bookingId,
                'worker_shift_id' => $workerShiftId,
                'compensation_plan_id' => $compensationPlanId,
                'direction' => $direction,
                'amount_minor' => $amountMinor,
                'currency' => $currency,
                'status' => $status,
                'idempotency_key' => $idempotencyKey,
                'policy_snapshot' => $policySnapshot,
                'reversed_entry_id' => $reversedEntryId,
                'notes' => $notes,
                'earned_at' => $effectiveAt,
            ]);
        });

        $this->rebuildDailyStatement->execute($workerProfileId, $entry->earned_at, $currency);

        return $entry->fresh();
    }
}
