<?php

namespace App\Queries;

use App\Domain\Booking\Models\Booking;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;
use Spatie\QueryBuilder\AllowedFilter;

/** @extends ListQuery<Booking> */
class CustomerBookingListQuery extends ListQuery
{
    public function __construct(
        private readonly ?int $customerUserId = null,
    ) {}

    /**
     * @return Builder<Booking>
     */
    protected function baseQuery(Request $request): Builder
    {
        return Booking::query()
            ->with(['zone:id,name', 'customer:id,name,phone'])
            ->when($this->customerUserId !== null, fn (Builder $q) => $q->where('customer_id', $this->customerUserId));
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
            AllowedFilter::exact('status'),
            AllowedFilter::exact('booking_type'),
        ];
    }

    /**
     * @return array<int, string>
     */
    protected function allowedSorts(): array
    {
        return ['id', 'created_at', 'scheduled_start_at', 'total_amount'];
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
            'status' => $model->status->value,
            'booking_type' => $model->booking_type->value,
            'zone_name' => $model->zone?->name,
            'customer_name' => $model->customer?->name,
            'customer_phone' => $model->customer?->phone,
            'total_amount' => (float) $model->total_amount,
            'currency' => $model->currency,
            'created_at' => format_datetime($model->created_at),
            'created_at_formatted' => format_date($model->created_at),
            'scheduled_start_at' => format_datetime($model->scheduled_start_at),
        ];
    }
}
