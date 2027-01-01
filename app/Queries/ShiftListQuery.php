<?php

namespace App\Queries;

use App\Domain\Compensation\Models\WorkerShift;
use App\Domain\Worker\Models\WorkerProfile;
use App\Settings\GeneralSettings;
use DateInvalidTimeZoneException;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;
use Spatie\QueryBuilder\AllowedFilter;

/** @extends ListQuery<WorkerShift> */
class ShiftListQuery extends ListQuery
{
    /**
     * @return Builder<WorkerShift>
     */
    protected function baseQuery(Request $request): Builder
    {
        return WorkerShift::query()
            ->with(['worker:id,display_name,worker_code', 'zone:id,name,timezone']);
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
                    $sub->whereHas('worker', fn (Builder $w) => $w
                        ->where('display_name', 'like', "%{$search}%")
                        ->orWhere('worker_code', 'like', "%{$search}%"))
                        ->orWhereHas('zone', fn (Builder $z) => $z->where('name', 'like', "%{$search}%"));
                });
            }),
            AllowedFilter::callback('status', function (Builder $query, mixed $value): void {
                $status = trim((string) $value);
                if ($status === '' || $status === 'all') {
                    return;
                }

                $query->where('status', $status);
            }),
            AllowedFilter::callback('zone_id', function (Builder $query, mixed $value): void {
                $zoneId = trim((string) $value);
                if ($zoneId === '' || $zoneId === 'all') {
                    return;
                }

                $query->where('zone_id', $zoneId);
            }),
            AllowedFilter::callback('date_from', function (Builder $query, mixed $value): void {
                $dateFrom = trim((string) $value);
                if ($dateFrom === '') {
                    return;
                }

                $query->whereDate('shift_date', '>=', $dateFrom);
            }),
            AllowedFilter::callback('date_to', function (Builder $query, mixed $value): void {
                $dateTo = trim((string) $value);
                if ($dateTo === '') {
                    return;
                }

                $query->whereDate('shift_date', '<=', $dateTo);
            }),
        ];
    }

    /**
     * The shifts page sends filters as Spatie's `filter[...]` parameters,
     * so read them from there (falling back to top-level keys).
     *
     * @param  list<string>  $keys
     * @return array<string, string>
     */
    public function filters(Request $request, array $keys = ['search', 'status', 'zone_id', 'date_from', 'date_to']): array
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
     * Headline counts for the shifts page widgets.
     *
     * "Today" is the calendar date in the platform's configured
     * GeneralSettings timezone (falling back to the app timezone),
     * not the UTC date the timestamps are stored in.
     *
     * @return array{total_workers: int, checked_in_today: int, checked_out_today: int}
     */
    public function stats(): array
    {
        $timezone = app(GeneralSettings::class)->default_timezone
            ?: config('app.timezone', 'UTC');

        try {
            $startOfDay = now($timezone)->startOfDay()->utc();
            $endOfDay = now($timezone)->endOfDay()->utc();
        } catch (DateInvalidTimeZoneException) {
            $startOfDay = today()->startOfDay();
            $endOfDay = today()->endOfDay();
        }

        return [
            'total_workers' => WorkerProfile::query()->count(),
            'checked_in_today' => WorkerShift::query()
                ->whereBetween('check_in_at', [$startOfDay, $endOfDay])
                ->count(),
            'checked_out_today' => WorkerShift::query()
                ->whereBetween('check_out_at', [$startOfDay, $endOfDay])
                ->count(),
        ];
    }

    /**
     * @return array<int, string>
     */
    protected function allowedSorts(): array
    {
        return ['id', 'shift_date', 'scheduled_start_at', 'eligible_minutes', 'created_at'];
    }

    protected function defaultSort(): string
    {
        return '-shift_date';
    }

    /**
     * @param  WorkerShift  $model
     * @return array<string, mixed>
     */
    protected function transform(Model $model): array
    {
        return [
            'id' => $model->id,
            'worker_name' => $model->worker->display_name ?? 'Worker',
            'worker_code' => $model->worker?->worker_code,
            'zone_name' => $model->zone?->name,
            'shift_date' => format_date($model->shift_date, null, $model->shift_date->format('e')),
            'scheduled_start_at' => format_datetime($model->scheduled_start_at),
            'scheduled_end_at' => format_datetime($model->scheduled_end_at),
            'check_in_at' => format_datetime($model->check_in_at),
            'check_out_at' => format_datetime($model->check_out_at),
            'eligible_minutes' => $model->eligible_minutes,
            'status' => $model->status->value,
            'rejection_reason' => $model->rejection_reason,
        ];
    }
}
