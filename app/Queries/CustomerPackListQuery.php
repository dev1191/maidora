<?php

namespace App\Queries;

use App\Domain\Catalog\Models\CustomerPack;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;
use Spatie\QueryBuilder\AllowedFilter;

/** @extends ListQuery<CustomerPack> */
class CustomerPackListQuery extends ListQuery
{
    public function __construct(
        private readonly ?int $customerUserId = null,
    ) {}

    /**
     * @return Builder<CustomerPack>
     */
    protected function baseQuery(Request $request): Builder
    {
        return CustomerPack::query()
            ->with('servicePack:id,name,visit_count,duration_minutes,price')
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

                $query->whereHas('servicePack', fn (Builder $p) => $p->where('name', 'like', "%{$search}%"));
            }),
            AllowedFilter::exact('status'),
        ];
    }

    /**
     * @return array<int, string>
     */
    protected function allowedSorts(): array
    {
        return ['id', 'expires_at', 'remaining_visits', 'created_at'];
    }

    /**
     * @param  CustomerPack  $model
     * @return array<string, mixed>
     */
    protected function transform(Model $model): array
    {
        $visitCount = (int) $model->servicePack->visit_count;
        $remainingVisits = (int) $model->remaining_visits;

        return [
            'id' => $model->id,
            'pack_name' => (string) $model->servicePack->name,
            'visit_count' => $visitCount,
            'remaining_visits' => $remainingVisits,
            'used_visits' => max(0, $visitCount - $remainingVisits),
            'duration_minutes' => (int) $model->servicePack->duration_minutes,
            'price' => (float) $model->servicePack->price,
            'status' => $model->status,
            'expires_at_formatted' => format_date($model->expires_at),
            'created_at_formatted' => format_date($model->created_at),
        ];
    }
}
