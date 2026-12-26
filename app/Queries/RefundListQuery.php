<?php

declare(strict_types=1);

namespace App\Queries;

use App\Domain\Payment\Models\Refund;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;
use Spatie\QueryBuilder\AllowedFilter;

/** @extends ListQuery<Refund> */
class RefundListQuery extends ListQuery
{
    /**
     * @return Builder<Refund>
     */
    protected function baseQuery(Request $request): Builder
    {
        return Refund::query()
            ->with(['payment:id,payment_reference', 'booking:id,booking_number', 'customer:id,name,phone']);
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
        return ['id', 'amount', 'created_at'];
    }

    protected function defaultSort(): string
    {
        return '-id';
    }

    /**
     * @param  Refund  $model
     * @return array<string, mixed>
     */
    protected function transform(Model $model): array
    {
        return [
            'id' => $model->id,
            'refund_reference' => $model->refund_reference,
            'payment_reference' => $model->payment?->payment_reference,
            'booking_number' => $model->booking?->booking_number,
            'customer_name' => $model->customer->name ?? $model->customer->phone ?? 'Customer',
            'amount' => (float) $model->amount,
            'currency' => $model->currency,
            'destination' => $model->destination->value,
            'status' => $model->status->value,
            'reason' => $model->reason,
            'rejection_reason' => $model->rejection_reason,
            'created_at' => format_datetime($model->created_at),
        ];
    }
}
