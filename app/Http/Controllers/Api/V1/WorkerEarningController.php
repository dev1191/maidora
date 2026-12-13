<?php

namespace App\Http\Controllers\Api\V1;

use App\Domain\Compensation\Models\Payout;
use App\Domain\Compensation\Models\WorkerEarning;
use App\Domain\Compensation\Models\WorkerEarningEntry;
use App\Domain\Worker\Models\WorkerProfile;
use App\Enums\WorkerEarningSourceType;
use App\Models\User;
use Dedoc\Scramble\Attributes\Group;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;

#[Group('Worker - Earnings')]
class WorkerEarningController extends ApiController
{
    public function earnings(Request $request): JsonResponse
    {
        $worker = $this->requireWorkerProfile($request);
        $validated = $request->validate([
            'from' => ['sometimes', 'date_format:Y-m-d'],
            'to' => ['sometimes', 'date_format:Y-m-d'],
            'group_by' => ['sometimes', 'in:day,week,month'],
        ]);

        if (
            isset($validated['from'], $validated['to'])
            && $validated['from'] > $validated['to']
        ) {
            throw ValidationException::withMessages([
                'to' => ['The to date must be on or after the from date.'],
            ]);
        }

        $statementsQuery = WorkerEarning::query()
            ->where('worker_profile_id', $worker->id);
        $entriesQuery = WorkerEarningEntry::query()
            ->where('worker_profile_id', $worker->id);

        if (isset($validated['from'])) {
            $statementsQuery->whereDate('earning_date', '>=', $validated['from']);
            $entriesQuery->whereDate('earned_at', '>=', $validated['from']);
        }
        if (isset($validated['to'])) {
            $statementsQuery->whereDate('earning_date', '<=', $validated['to']);
            $entriesQuery->whereDate('earned_at', '<=', $validated['to']);
        }

        $statements = $statementsQuery
            ->latest('earning_date')
            ->limit(30)
            ->get()
            ->map(fn (WorkerEarning $statement): array => [
                'id' => $statement->id,
                'earning_date' => $statement->earning_date->toDateString(),
                'currency' => $statement->currency,
                'gross_minor' => $statement->gross_minor,
                'reversal_minor' => $statement->reversal_minor,
                'net_minor' => $statement->net_minor,
                'available_minor' => $statement->available_minor,
                'reserved_minor' => $statement->reserved_minor,
                'paid_minor' => $statement->paid_minor,
                'entries_count' => $statement->entries_count,
            ]);

        $entries = $entriesQuery
            ->latest('earned_at')
            ->limit(50)
            ->get()
            ->map(fn (WorkerEarningEntry $entry): array => [
                'id' => $entry->id,
                'source_type' => $entry->source_type->value,
                'source_id' => $entry->source_id,
                'direction' => $entry->direction->value,
                'amount_minor' => $entry->amount_minor,
                'currency' => $entry->currency,
                'status' => $entry->status->value,
                'notes' => $entry->notes,
                'earned_at' => $entry->earned_at->toIso8601String(),
            ]);

        $summaryStatements = $statementsQuery
            ->clone()
            ->reorder()
            ->limit(PHP_INT_MAX)
            ->get();
        $jobsCount = $entriesQuery->clone()
            ->where('source_type', WorkerEarningSourceType::Booking->value)
            ->distinct()
            ->count('source_id');

        $summary = [
            'gross_minor' => (int) $summaryStatements->sum('gross_minor'),
            'net_minor' => (int) $summaryStatements->sum('net_minor'),
            'available_minor' => (int) $summaryStatements->sum('available_minor'),
            'reserved_minor' => (int) $summaryStatements->sum('reserved_minor'),
            'paid_minor' => (int) $summaryStatements->sum('paid_minor'),
            'jobs_count' => $jobsCount,
            'currency' => $summaryStatements->first()?->currency ?? 'INR',
        ];

        return $this->success([
            'daily_statements' => $statements,
            'entries' => $entries,
            'summary' => $summary,
        ]);
    }

    public function payouts(Request $request): JsonResponse
    {
        $worker = $this->requireWorkerProfile($request);

        $payouts = Payout::query()
            ->with(['period', 'payoutAccount'])
            ->where('worker_profile_id', $worker->id)
            ->latest('id')
            ->limit(30)
            ->get()
            ->map(fn (Payout $payout): array => $this->formatPayout($payout));

        return $this->success($payouts);
    }

    public function showPayout(Request $request, Payout $payout): JsonResponse
    {
        $worker = $this->requireWorkerProfile($request);

        if ($payout->worker_profile_id !== $worker->id) {
            abort(403, 'Payout does not belong to this worker.');
        }

        $payout->load(['period', 'payoutAccount', 'items.earningEntry']);

        return $this->success([
            ...$this->formatPayout($payout),
            'items' => $payout->items->map(fn ($item): array => [
                'id' => $item->id,
                'amount_minor' => $item->amount_minor,
                'currency' => $item->currency,
                'description' => $item->description,
                'source_type' => $item->earningEntry?->source_type->value,
            ]),
        ]);
    }

    private function requireWorkerProfile(Request $request): WorkerProfile
    {
        /** @var User $user */
        $user = $request->user();
        $worker = $user->workerProfile;

        if ($worker === null) {
            throw ValidationException::withMessages([
                'worker' => 'Worker profile not found.',
            ]);
        }

        return $worker;
    }

    /**
     * @return array<string, mixed>
     */
    private function formatPayout(Payout $payout): array
    {
        return [
            'id' => $payout->id,
            'payout_number' => $payout->payout_number,
            'period_code' => $payout->period?->code,
            'period_name' => $payout->period?->name,
            'method' => $payout->method?->value,
            'currency' => $payout->currency,
            'gross_minor' => $payout->gross_minor,
            'deduction_minor' => $payout->deduction_minor,
            'net_minor' => $payout->net_minor,
            'status' => $payout->status->value,
            'masked_account' => $payout->payoutAccount?->maskedIdentifier(),
            'external_reference' => $payout->external_reference,
            'failure_reason' => $payout->failure_reason,
            'paid_at' => $payout->paid_at?->toIso8601String(),
        ];
    }
}
