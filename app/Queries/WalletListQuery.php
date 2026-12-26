<?php

declare(strict_types=1);

namespace App\Queries;

use App\Domain\Payment\Models\CustomerWallet;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;
use Spatie\QueryBuilder\AllowedFilter;

/** @extends ListQuery<CustomerWallet> */
class WalletListQuery extends ListQuery
{
    /**
     * @return Builder<CustomerWallet>
     */
    protected function baseQuery(Request $request): Builder
    {
        return CustomerWallet::query()
            ->with('customer:id,name,phone,email');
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

                $query->whereHas('customer', fn (Builder $c) => $c
                    ->where('name', 'like', "%{$search}%")
                    ->orWhere('phone', 'like', "%{$search}%")
                    ->orWhere('email', 'like', "%{$search}%"));
            }),
            AllowedFilter::callback('status', function (Builder $query, mixed $value): void {
                $status = trim((string) $value);
                if ($status === 'active') {
                    $query->where('is_frozen', false);
                } elseif ($status === 'frozen') {
                    $query->where('is_frozen', true);
                }
            }),
        ];
    }

    /**
     * @return array<int, string>
     */
    protected function allowedSorts(): array
    {
        return ['id', 'balance', 'updated_at'];
    }

    protected function defaultSort(): string
    {
        return '-updated_at';
    }

    /**
     * @param  CustomerWallet  $model
     * @return array<string, mixed>
     */
    protected function transform(Model $model): array
    {
        return [
            'id' => $model->id,
            'customer_id' => $model->customer_id,
            'customer_name' => $model->customer->name ?? $model->customer->phone ?? 'Customer',
            'customer_phone' => $model->customer?->phone,
            'currency' => $model->currency,
            'balance' => (float) $model->balance,
            'is_frozen' => $model->is_frozen,
            'frozen_reason' => $model->frozen_reason,
        ];
    }
}
