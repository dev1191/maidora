<?php

declare(strict_types=1);

namespace App\Queries;

use App\Domain\Compensation\Models\Payout;
use App\Enums\PayoutAccountVerificationStatus;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;
use Spatie\QueryBuilder\AllowedFilter;

/** @extends ListQuery<Payout> */
class PayoutListQuery extends ListQuery
{
    /**
     * @return Builder<Payout>
     */
    protected function baseQuery(Request $request): Builder
    {
        return Payout::query()
            ->with(['period:id,code,name', 'worker:id,display_name,worker_code', 'payoutAccount']);
    }

    /**
     * @return array<int, AllowedFilter|string>
     */
    protected function allowedFilters(): array
    {
        return [
            AllowedFilter::callback('status', function (Builder $query, mixed $value): void {
                $status = trim((string) $value);
                if ($status !== '' && $status !== 'all') {
                    $query->where('status', $status);
                }
            }),
        ];
    }

    /**
     * @return array<int, string>
     */
    protected function allowedSorts(): array
    {
        return ['id', 'net_minor', 'paid_at', 'created_at'];
    }

    protected function defaultSort(): string
    {
        return '-id';
    }

    /**
     * @param  Payout  $model
     * @return array<string, mixed>
     */
    protected function transform(Model $model): array
    {
        return [
            'id' => $model->id,
            'payout_number' => $model->payout_number,
            'period_code' => $model->period?->code,
            'worker_name' => $model->worker->display_name ?? 'Worker',
            'worker_code' => $model->worker?->worker_code,
            'method' => $model->method?->value,
            'masked_account' => $model->payoutAccount?->maskedIdentifier(),
            'account_verified' => $model->payoutAccount?->verification_status === PayoutAccountVerificationStatus::Verified,
            'currency' => $model->currency,
            'gross_minor' => $model->gross_minor,
            'deduction_minor' => $model->deduction_minor,
            'net_minor' => $model->net_minor,
            'status' => $model->status->value,
            'failure_reason' => $model->failure_reason,
            'external_reference' => $model->external_reference,
            'paid_at' => format_datetime($model->paid_at),
        ];
    }
}
