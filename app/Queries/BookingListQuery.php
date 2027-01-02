<?php

declare(strict_types=1);

namespace App\Queries;

use App\Domain\Booking\Models\Booking;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;
use Spatie\QueryBuilder\AllowedFilter;

/** @extends ListQuery<Booking> */
class BookingListQuery extends ListQuery
{
    /**
     * @return Builder<Booking>
     */
    protected function baseQuery(Request $request): Builder
    {
        return Booking::query()
            ->where('booking_type', '!=', 'scheduled')
            ->with(['customer:id,name,phone', 'zone:id,name,code']);
    }

    /**
     * @return array<int, AllowedFilter|string>
     */
    protected function allowedFilters(): array
    {
        return [
            AllowedFilter::callback('search', function (Builder $query, mixed $value): void {
                $search = trim((string) $value);
                if ($search === '') {
                    return;
                }

                $query->where(function (Builder $sub) use ($search): void {
                    $sub->where('booking_number', 'like', "%{$search}%")
                        ->orWhereHas('customer', fn (Builder $c) => $c
                            ->where('phone', 'like', "%{$search}%")
                            ->orWhere('name', 'like', "%{$search}%"));
                });
            }),
            AllowedFilter::callback('status', function (Builder $query, mixed $value): void {
                $status = trim((string) $value);
                if ($status !== '' && $status !== 'all') {
                    $query->where('status', $status);
                }
            }),
            AllowedFilter::callback('booking_type', function (Builder $query, mixed $value): void {
                $type = trim((string) $value);
                if ($type !== '' && $type !== 'all') {
                    $query->where('booking_type', $type);
                }
            }),
            AllowedFilter::callback('zone_id', function (Builder $query, mixed $value): void {
                $zoneId = (int) $value;
                if ($zoneId > 0) {
                    $query->where('zone_id', $zoneId);
                }
            }),
            AllowedFilter::callback('date_from', function (Builder $query, mixed $value): void {
                $date = trim((string) $value);
                if ($date !== '') {
                    $query->whereDate('created_at', '>=', $date);
                }
            }),
            AllowedFilter::callback('date_to', function (Builder $query, mixed $value): void {
                $date = trim((string) $value);
                if ($date !== '') {
                    $query->whereDate('created_at', '<=', $date);
                }
            }),
        ];
    }

    /**
     * @return array<int, string>
     */
    protected function allowedSorts(): array
    {
        return ['id', 'created_at', 'scheduled_start_at', 'total_amount'];
    }

    protected function defaultSort(): string
    {
        return '-id';
    }

    /**
     * @param  Booking  $model
     * @return array<string, mixed>
     */
    protected function transform(Model $model): array
    {
        return [
            'id' => $model->id,
            'booking_number' => $model->booking_number,
            'customer_name' => $model->customer->name ?? $model->customer->phone ?? 'Customer',
            'customer_phone' => $model->customer?->phone,
            'zone_name' => $model->zone?->name,
            'booking_type' => $model->booking_type->value,
            'status' => $model->status->value,
            'payment_status' => $model->payment_status->value,
            'total_amount' => (float) $model->total_amount,
            'currency' => $model->currency,
            'scheduled_start_at' => format_datetime($model->scheduled_start_at),
            'created_at' => format_datetime($model->created_at),
        ];
    }
}
