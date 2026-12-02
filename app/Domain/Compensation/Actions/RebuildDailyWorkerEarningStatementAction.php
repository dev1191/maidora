<?php

namespace App\Domain\Compensation\Actions;

use App\Domain\Compensation\Models\WorkerEarning;
use App\Domain\Compensation\Models\WorkerEarningEntry;
use App\Enums\LedgerDirection;
use App\Enums\WorkerEarningStatus;
use Carbon\CarbonInterface;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;

class RebuildDailyWorkerEarningStatementAction
{
    public function execute(int $workerProfileId, CarbonInterface|string $earningDate, string $currency): WorkerEarning
    {
        $dateString = $earningDate instanceof CarbonInterface ? $earningDate->toDateString() : Carbon::parse($earningDate)->toDateString();

        return DB::transaction(function () use ($workerProfileId, $dateString, $currency): WorkerEarning {
            $statement = WorkerEarning::query()
                ->where('worker_profile_id', $workerProfileId)
                ->whereDate('earning_date', $dateString)
                ->where('currency', $currency)
                ->lockForUpdate()
                ->first();

            if ($statement === null) {
                $statement = WorkerEarning::query()->create([
                    'worker_profile_id' => $workerProfileId,
                    'earning_date' => $dateString,
                    'currency' => $currency,
                ]);
            }

            $entries = WorkerEarningEntry::query()
                ->where('worker_profile_id', $workerProfileId)
                ->whereDate('earned_at', $dateString)
                ->where('currency', $currency)
                ->lockForUpdate()
                ->get();

            $grossMinor = 0;
            $reversalMinor = 0;
            $availableMinor = 0;
            $reservedMinor = 0;
            $paidMinor = 0;

            foreach ($entries as $entry) {
                if ($entry->worker_earning_id !== $statement->id) {
                    $entry->update(['worker_earning_id' => $statement->id]);
                }

                $signed = $entry->direction === LedgerDirection::Credit
                    ? $entry->amount_minor
                    : -$entry->amount_minor;

                if ($entry->direction === LedgerDirection::Credit) {
                    $grossMinor += $entry->amount_minor;
                } else {
                    $reversalMinor += $entry->amount_minor;
                }

                match ($entry->status) {
                    WorkerEarningStatus::Available => $availableMinor += $signed,
                    WorkerEarningStatus::Reserved => $reservedMinor += $signed,
                    WorkerEarningStatus::Paid => $paidMinor += $signed,
                    default => null,
                };
            }

            $statement->update([
                'gross_minor' => $grossMinor,
                'reversal_minor' => $reversalMinor,
                'net_minor' => $grossMinor - $reversalMinor,
                'available_minor' => $availableMinor,
                'reserved_minor' => max(0, $reservedMinor),
                'paid_minor' => max(0, $paidMinor),
                'entries_count' => $entries->count(),
                'rebuilt_at' => now(),
            ]);

            return $statement->fresh();
        });
    }
}
