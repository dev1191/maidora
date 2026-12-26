<?php

namespace App\Queries;

use App\Domain\Worker\Models\WorkerProfile;
use App\Enums\WorkerOnboardingStage;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;
use Spatie\QueryBuilder\AllowedFilter;

/** @extends ListQuery<WorkerProfile> */
class WorkerListQuery extends ListQuery
{
    /**
     * @return Builder<WorkerProfile>
     */
    protected function baseQuery(Request $request): Builder
    {
        return WorkerProfile::query()
            ->with(['user:id,phone,email,status', 'homeZone:id,name,code'])
            ->withCount('documents');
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
                        ->orWhere('worker_code', 'like', "%{$search}%")
                        ->orWhereHas('user', fn (Builder $u) => $u->where('phone', 'like', "%{$search}%"));
                });
            }),
            AllowedFilter::callback('status', function (Builder $query, mixed $value): void {
                $status = trim((string) $value);
                if ($status === '' || $status === 'all') {
                    return;
                }

                $query->where('approval_status', $status);
            }),
            AllowedFilter::callback('zone_id', function (Builder $query, mixed $value): void {
                $zoneId = trim((string) $value);
                if ($zoneId === '' || $zoneId === 'all') {
                    return;
                }

                $query->where('home_zone_id', $zoneId);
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
     * The workers page sends filters as Spatie's `filter[...]` parameters,
     * so read them from there (falling back to top-level keys).
     *
     * @param  list<string>  $keys
     * @return array<string, string>
     */
    public function filters(Request $request, array $keys = ['search', 'status', 'zone_id']): array
    {
        $filter = $request->query('filter', []);
        $filter = is_array($filter) ? $filter : [];

        $filters = [];
        foreach ($keys as $key) {
            $filters[$key] = trim((string) ($filter[$key] ?? $request->string($key)));
        }

        return $filters;
    }

    /**
     * @return array<int, string>
     */
    protected function allowedSorts(): array
    {
        return ['id', 'display_name', 'created_at'];
    }

    /**
     * @param  WorkerProfile  $model
     * @return array<string, mixed>
     */
    protected function transform(Model $model): array
    {
        return [
            'id' => $model->id,
            'worker_code' => $model->worker_code,
            'display_name' => $model->display_name,
            'avatar' => $model->user->avatar ?? null,
            'phone' => demo_mask_phone($model->user?->phone),
            'approval_status' => $model->approval_status->value,
            'onboarding_stage' => $model->onboarding_stage ?? WorkerOnboardingStage::Applied->value,
            'availability_status' => $model->availability_status->value,
            'home_zone' => $model->homeZone?->name,
            'documents_count' => $model->documents_count,
            'approved_at' => format_date($model->approved_at),
            'created_at' => format_date($model->created_at),
        ];
    }
}
