<?php

namespace App\Queries;

use App\Domain\Customer\Models\CustomerProfile;
use App\Domain\Customer\Models\UserAddress;
use App\Enums\UserStatus;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;
use Spatie\QueryBuilder\AllowedFilter;

/** @extends ListQuery<CustomerProfile> */
class CustomerListQuery extends ListQuery
{
    /**
     * @return Builder<CustomerProfile>
     */
    protected function baseQuery(Request $request): Builder
    {
        return CustomerProfile::query()
            ->whereDoesntHave('user.workerProfile')
            ->with([
                'user' => fn ($query) => $query
                    ->withCount(['addresses', 'bookings'])
                    ->with([
                        'addresses' => fn ($addressQuery) => $addressQuery
                            ->with('zone:id,name,code')
                            ->orderByDesc('is_default')
                            ->latest('id'),
                    ]),
            ]);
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
                    $sub->where('display_name', 'like', "%{$search}%")
                        ->orWhereHas('user', function (Builder $u) use ($search): void {
                            $u->where('phone', 'like', "%{$search}%")
                                ->orWhere('email', 'like', "%{$search}%")
                                ->orWhere('name', 'like', "%{$search}%");
                        });
                });
            }),
            AllowedFilter::callback('status', function (Builder $query, mixed $value): void {
                $status = trim((string) $value);
                if ($status === '') {
                    return;
                }

                $query->whereHas('user', fn (Builder $u) => $u->where('status', $status));
            }),
        ];
    }

    /**
     * @return array<int, string>
     */
    protected function allowedSorts(): array
    {
        return ['id', 'display_name', 'created_at'];
    }

    /**
     * @param  CustomerProfile  $model
     * @return array<string, mixed>
     */
    protected function transform(Model $model): array
    {
        return [
            'id' => $model->id,
            'user_id' => $model->user_id,
            'display_name' => $model->display_name ?? $model->user->name ?? 'Customer',
            'avatar' => $model->user->avatar ?? null,
            'phone' => demo_mask_phone($model->user?->phone),
            'email' => demo_mask_email($model->user?->email),
            'status' => $model->user?->status->value ?? UserStatus::Active->value,
            'addresses_count' => $model->user->addresses_count ?? 0,
            'bookings_count' => $model->user->bookings_count ?? 0,
            'addresses' => $model->user?->addresses->map(fn (UserAddress $address): array => [
                'id' => $address->id,
                'label' => $address->label,
                'address_text' => $address->address_text,
                'latitude' => (float) $address->latitude,
                'longitude' => (float) $address->longitude,
                'zone_name' => $address->zone?->name,
                'instructions' => $address->instructions,
                'is_default' => $address->is_default,
            ])->values()->all() ?? [],
            'created_at' => format_date($model->created_at),
            'created_at_formatted' => format_date($model->created_at),
        ];
    }
}
