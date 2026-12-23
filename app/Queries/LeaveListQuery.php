<?php

namespace App\Queries;

use App\Domain\Compensation\Models\WorkerLeave;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;
use Spatie\QueryBuilder\AllowedFilter;

/** @extends ListQuery<WorkerLeave> */
class LeaveListQuery extends ListQuery
{
    /**
     * @return Builder<WorkerLeave>
     */
    protected function baseQuery(Request $request): Builder
    {
        return WorkerLeave::query()
            ->with(['worker:id,display_name,worker_code']);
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
                    $sub->where('reason', 'like', "%{$search}%")
                        ->orWhereHas('worker', fn (Builder $w) => $w
                            ->where('display_name', 'like', "%{$search}%")
                            ->orWhere('worker_code', 'like', "%{$search}%"));
                });
            }),
            AllowedFilter::callback('status', function (Builder $query, mixed $value): void {
                $status = trim((string) $value);
                if ($status === '' || $status === 'all') {
                    return;
                }

                $query->where('status', $status);
            }),
        ];
    }

    /**
     * The leaves page sends filters as Spatie's `filter[...]` parameters,
     * so read them from there (falling back to top-level keys).
     *
     * @param  list<string>  $keys
     * @return array<string, string>
     */
    public function filters(Request $request, array $keys = ['search', 'status']): array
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
        return ['id', 'leave_date', 'created_at'];
    }

    protected function defaultSort(): string
    {
        return '-leave_date';
    }

    /**
     * @param  WorkerLeave  $model
     * @return array<string, mixed>
     */
    protected function transform(Model $model): array
    {
        return [
            'id' => $model->id,
            'leave_date' => format_date($model->leave_date, null, $model->leave_date->format('e')),
            'reason' => $model->reason,
            'status' => $model->status,
            'worker_name' => $model->worker->display_name ?? 'Worker',
            'worker_code' => $model->worker?->worker_code,
        ];
    }
}
