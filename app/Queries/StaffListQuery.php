<?php

declare(strict_types=1);

namespace App\Queries;

use App\Models\User;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;
use Spatie\QueryBuilder\AllowedFilter;

/** @extends ListQuery<User> */
class StaffListQuery extends ListQuery
{
    /**
     * @return Builder<User>
     */
    protected function baseQuery(Request $request): Builder
    {
        return User::query()
            ->whereHas('roles')
            ->with('roles:id,name');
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
                    $sub->where('name', 'like', "%{$search}%")
                        ->orWhere('email', 'like', "%{$search}%")
                        ->orWhere('phone', 'like', "%{$search}%");
                });
            }),
            AllowedFilter::callback('role', function (Builder $query, mixed $value): void {
                $role = trim((string) $value);
                if ($role !== '' && $role !== 'all') {
                    $query->whereHas('roles', fn (Builder $roles) => $roles->where('name', $role));
                }
            }),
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
        return ['id', 'name', 'created_at'];
    }

    protected function defaultSort(): string
    {
        return '-id';
    }

    /**
     * @param  User  $model
     * @return array<string, mixed>
     */
    protected function transform(Model $model): array
    {
        return [
            'id' => $model->id,
            'name' => $model->name,
            'email' => demo_mask_email($model->email),
            'phone' => demo_mask_phone($model->phone),
            'status' => $model->status->value,
            'roles' => $model->roles->pluck('name')->values()->all(),
            'created_at' => format_date($model->created_at),
        ];
    }
}
