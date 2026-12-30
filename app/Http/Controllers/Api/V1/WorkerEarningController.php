<?php

namespace App\Http\Controllers\Api\V1;

use App\Domain\Compensation\Actions\UpdateWorkerPayoutAccountAction;
use App\Domain\Compensation\Models\Payout;
use App\Domain\Compensation\Models\WorkerEarning;
use App\Domain\Compensation\Models\WorkerEarningEntry;
use App\Domain\Compensation\Models\WorkerPayoutAccount;
use App\Domain\Worker\Models\WorkerProfile;
use App\Enums\PayoutMethod;
use App\Enums\WorkerEarningSourceType;
use App\Models\User;
use App\Settings\GeneralSettings;
use Barryvdh\DomPDF\Facade\Pdf;
use Dedoc\Scramble\Attributes\Group;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Support\Carbon;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;

#[Group('Worker - Earnings')]
class WorkerEarningController extends ApiController
{
    public function earnings(Request $request): JsonResponse
    {
        $worker = $this->requireWorkerProfile($request);
        $settings = app(GeneralSettings::class);
        $validated = $request->validate([
            'from' => ['sometimes', 'date_format:Y-m-d'],
            'to' => ['sometimes', 'date_format:Y-m-d'],
            'group_by' => ['sometimes', 'in:day,week,month'],
            'per_page' => ['sometimes', 'integer', 'min:1', 'max:100'],
        ]);

        if (
            isset($validated['from'], $validated['to'])
            && $validated['from'] > $validated['to']
        ) {
            throw ValidationException::withMessages([
                'to' => ['The to date must be on or after the from date.'],
            ]);
        }

        if (isset($validated['from'], $validated['to'])) {
            $maxDays = (int) $settings->max_earnings_date_range_days;
            $from = Carbon::parse($validated['from'])->startOfDay();
            $to = Carbon::parse($validated['to'])->endOfDay();
            if ($from->diffInDays($to) > $maxDays) {
                throw ValidationException::withMessages([
                    'to' => ['Date range cannot exceed '.$maxDays.' days.'],
                ]);
            }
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

        $groupBy = $validated['group_by'] ?? 'day';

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

        // Apply group_by grouping to daily statements
        if ($groupBy !== 'day') {
            $statements = collect($this->groupStatements($statements->all(), $groupBy));
        }

        $perPage = (int) ($validated['per_page'] ?? 50);
        $entries = $entriesQuery
            ->latest('earned_at')
            ->paginate($perPage)
            ->through(fn (WorkerEarningEntry $entry): array => [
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
            'currency' => $summaryStatements->first()->currency ?? 'INR',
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

    public function payoutAccounts(Request $request): JsonResponse
    {
        $worker = $this->requireWorkerProfile($request);

        $accounts = WorkerPayoutAccount::query()
            ->where('worker_profile_id', $worker->id)
            ->orderBy('is_default', 'desc')
            ->orderBy('id', 'desc')
            ->get()
            ->map(fn (WorkerPayoutAccount $account): array => [
                'id' => $account->id,
                'method' => $account->method->value,
                'account_label' => $account->account_label,
                'masked_number' => $account->maskedIdentifier(),
                'verification_status' => $account->verification_status->value,
                'is_default' => (bool) $account->is_default,
                'active' => (bool) $account->active,
                'created_at' => $account->created_at->toIso8601String(),
            ]);

        return $this->success($accounts);
    }

    public function storePayoutAccount(
        Request $request,
        UpdateWorkerPayoutAccountAction $action,
    ): JsonResponse {
        $worker = $this->requireWorkerProfile($request);

        $validated = $request->validate([
            'method' => ['required', Rule::enum(PayoutMethod::class)],
            'account_label' => ['required', 'string', 'max:120'],
            'holder_name' => ['required', 'string', 'max:120'],
            'account_number' => ['required_without:account_identifier_encrypted', 'nullable', 'string', 'max:64'],
            'ifsc' => ['sometimes', 'nullable', 'string', 'max:32'],
            'account_identifier_encrypted' => ['required_without:account_number', 'nullable', 'string'],
            'account_last4' => ['required_with:account_identifier_encrypted', 'nullable', 'string', 'max:4'],
            'is_default' => ['sometimes', 'boolean'],
        ]);

        if (! empty($validated['account_number'])) {
            $rawIdentifier = trim((string) $validated['account_number']);
            $validated['account_identifier_encrypted'] = ! empty($validated['ifsc'])
                ? $rawIdentifier.'|'.strtoupper(trim((string) $validated['ifsc']))
                : $rawIdentifier;
            $validated['account_last4'] = substr($rawIdentifier, -4);
        }

        unset($validated['account_number'], $validated['ifsc']);

        $account = $action->execute($worker, $validated);

        return $this->success([
            'id' => $account->id,
            'method' => $account->method->value,
            'account_label' => $account->account_label,
            'masked_number' => $account->maskedIdentifier(),
            'verification_status' => $account->verification_status->value,
            'is_default' => (bool) $account->is_default,
            'active' => (bool) $account->active,
            'created_at' => $account->created_at->toIso8601String(),
        ], status: 201);
    }

    public function updatePayoutAccount(
        Request $request,
        WorkerPayoutAccount $account,
        UpdateWorkerPayoutAccountAction $action,
    ): JsonResponse {
        $worker = $this->requireWorkerProfile($request);

        if ($account->worker_profile_id !== $worker->id) {
            abort(403, 'This payout account does not belong to you.');
        }

        $validated = $request->validate([
            'account_label' => ['sometimes', 'string', 'max:120'],
            'holder_name' => ['sometimes', 'string', 'max:120'],
            'account_identifier_encrypted' => ['sometimes', 'string'],
            'account_last4' => ['sometimes', 'string', 'max:4'],
            'is_default' => ['sometimes', 'boolean'],
            'active' => ['sometimes', 'boolean'],
        ]);

        $account = $action->execute($worker, $validated, $account);

        return $this->success([
            'id' => $account->id,
            'method' => $account->method->value,
            'account_label' => $account->account_label,
            'masked_number' => $account->maskedIdentifier(),
            'verification_status' => $account->verification_status->value,
            'is_default' => (bool) $account->is_default,
            'active' => (bool) $account->active,
            'created_at' => $account->created_at->toIso8601String(),
        ]);
    }

    public function destroyPayoutAccount(
        Request $request,
        WorkerPayoutAccount $account,
        UpdateWorkerPayoutAccountAction $action,
    ): JsonResponse {
        $worker = $this->requireWorkerProfile($request);

        $action->delete($worker, $account);

        return $this->success([
            'message' => 'Payout account deleted successfully.',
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

    /**
     * Generate monthly earnings statement PDF.
     *
     * Query params:
     *   month - YYYY-MM (default: current month)
     */
    public function monthlyStatement(Request $request): Response
    {
        $worker = $this->requireWorkerProfile($request);

        $validated = $request->validate([
            'month' => ['sometimes', 'date_format:Y-m'],
        ]);

        $month = $validated['month'] ?? now()->format('Y-m');
        $startDate = Carbon::parse($month.'-01')->startOfMonth();
        $endDate = Carbon::parse($month.'-01')->endOfMonth();
        $settings = app(GeneralSettings::class);

        $statements = WorkerEarning::query()
            ->where('worker_profile_id', $worker->id)
            ->whereBetween('earning_date', [$startDate, $endDate])
            ->orderBy('earning_date')
            ->get();

        $summary = [
            'gross_minor' => (int) $statements->sum('gross_minor'),
            'net_minor' => (int) $statements->sum('net_minor'),
            'available_minor' => (int) $statements->sum('available_minor'),
            'paid_minor' => (int) $statements->sum('paid_minor'),
        ];

        $pdf = Pdf::loadView('statements.monthly', [
            'worker' => $worker->user,
            'workerProfile' => $worker,
            'month' => $startDate->format('F Y'),
            'startDate' => $startDate,
            'endDate' => $endDate,
            'statements' => $statements,
            'summary' => $summary,
            'currency' => $statements->first()->currency ?? 'NPR',
            'platformName' => $settings->platform_name,
            'supportEmail' => $settings->support_email,
            'supportPhone' => $settings->support_phone,
        ]);

        return $pdf->download("statement-{$month}.pdf");
    }

    /**
     * Generate annual tax certificate PDF.
     *
     * Query params:
     *   year - YYYY (default: current year)
     */
    public function taxCertificate(Request $request): Response
    {
        $worker = $this->requireWorkerProfile($request);

        $validated = $request->validate([
            'year' => ['sometimes', 'date_format:Y'],
        ]);

        $year = $validated['year'] ?? now()->format('Y');
        $startDate = Carbon::parse($year.'-01-01')->startOfYear();
        $endDate = Carbon::parse($year.'-12-31')->endOfYear();
        $settings = app(GeneralSettings::class);

        $statements = WorkerEarning::query()
            ->where('worker_profile_id', $worker->id)
            ->whereBetween('earning_date', [$startDate, $endDate])
            ->orderBy('earning_date')
            ->get();

        $summary = [
            'gross_minor' => (int) $statements->sum('gross_minor'),
            'net_minor' => (int) $statements->sum('net_minor'),
            'paid_minor' => (int) $statements->sum('paid_minor'),
        ];

        $pdf = Pdf::loadView('statements.tax-certificate', [
            'worker' => $worker->user,
            'workerProfile' => $worker,
            'year' => $year,
            'startDate' => $startDate,
            'endDate' => $endDate,
            'statements' => $statements,
            'summary' => $summary,
            'currency' => $statements->first()->currency ?? 'NPR',
            'platformName' => $settings->platform_name,
            'supportEmail' => $settings->support_email,
            'supportPhone' => $settings->support_phone,
        ]);

        return $pdf->download("tax-certificate-{$year}.pdf");
    }

    /**
     * Group daily earning statements by week or month.
     *
     * @param  array<int, array<string, mixed>>  $statements
     * @param  string  $groupBy  'day', 'week', or 'month'
     * @return array<int, array<string, mixed>>
     */
    private function groupStatements(array $statements, string $groupBy): array
    {
        $grouped = [];

        foreach ($statements as $statement) {
            $date = Carbon::parse($statement['earning_date']);

            $key = match ($groupBy) {
                'week' => $date->startOfWeek()->toDateString(),
                'month' => $date->startOfMonth()->toDateString(),
                default => $date->toDateString(),
            };

            $grouped[$key][] = $statement;
        }

        $result = [];

        foreach ($grouped as $key => $group) {
            $first = $group[0];
            $result[] = [
                'id' => null,
                'earning_date' => $key,
                'currency' => $first['currency'],
                'gross_minor' => (int) array_sum(array_column($group, 'gross_minor')),
                'reversal_minor' => (int) array_sum(array_column($group, 'reversal_minor')),
                'net_minor' => (int) array_sum(array_column($group, 'net_minor')),
                'available_minor' => (int) array_sum(array_column($group, 'available_minor')),
                'reserved_minor' => (int) array_sum(array_column($group, 'reserved_minor')),
                'paid_minor' => (int) array_sum(array_column($group, 'paid_minor')),
                'entries_count' => (int) array_sum(array_column($group, 'entries_count')),
            ];
        }

        return $result;
    }
}
