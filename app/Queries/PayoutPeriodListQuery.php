<?php

declare(strict_types=1);

namespace App\Queries;

use App\Domain\Compensation\Models\PayoutPeriod;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;
use Spatie\QueryBuilder\AllowedFilter;

/** @extends ListQuery<PayoutPeriod> */
class PayoutPeriodListQuery extends ListQuery
{
    /**
     * @return Builder<PayoutPeriod>
     */
    protected function baseQuery(Request $request): Builder
    {
        return PayoutPeriod::query()->with('zone:id,name');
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
        return ['id', 'period_start_date', 'created_at'];
    }

    protected function defaultSort(): string
    {
        return '-id';
    }

    /**
     * @param  PayoutPeriod  $model
     * @return array<string, mixed>
     */
    protected function transform(Model $model): array
    {
        return [
            'id' => $model->id,
            'code' => $model->code,
            'name' => $model->name,
            'zone_name' => $model->zone->name ?? 'All Zones',
            'period_start_date' => format_date($model->period_start_date),
            'period_end_date' => format_date($model->period_end_date),
            'currency' => $model->currency,
            'status' => $model->status->value,
            'total_workers' => $model->total_workers,
            'total_gross_minor' => $model->total_gross_minor,
            'total_net_minor' => $model->total_net_minor,
            'exception_count' => $model->exception_count,
            'calculated_at' => format_datetime($model->calculated_at),
            'approved_at' => format_datetime($model->approved_at),
            'closed_at' => format_datetime($model->closed_at),
        ];
    }
}
