<?php

declare(strict_types=1);

namespace App\Queries;

use App\Models\ScheduledTaskRun;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;
use Spatie\QueryBuilder\AllowedFilter;

/** @extends ListQuery<ScheduledTaskRun> */
class ScheduledTaskRunListQuery extends ListQuery
{
    /**
     * @return Builder<ScheduledTaskRun>
     */
    protected function baseQuery(Request $request): Builder
    {
        return ScheduledTaskRun::query();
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
                    $sub->where('task_name', 'like', "%{$search}%")
                        ->orWhere('output', 'like', "%{$search}%")
                        ->orWhere('error', 'like', "%{$search}%")
                        ->orWhere('triggered_by', 'like', "%{$search}%");
                });
            }),
            AllowedFilter::callback('status', function (Builder $query, mixed $value): void {
                $status = trim((string) $value);
                if ($status === '' || $status === 'all') {
                    return;
                }

                $query->where('status', $status);
            }),
            AllowedFilter::callback('triggered_by', function (Builder $query, mixed $value): void {
                $source = trim((string) $value);
                if ($source === '' || $source === 'all') {
                    return;
                }

                $query->where('triggered_by', $source);
            }),
        ];
    }

    /**
     * @return array<int, string>
     */
    protected function allowedSorts(): array
    {
        return ['id', 'task_name', 'status', 'started_at', 'duration_ms'];
    }

    protected function defaultSort(): string
    {
        return '-id';
    }

    /**
     * @param  ScheduledTaskRun  $row
     * @return array<string, mixed>
     */
    protected function transform(Model $row): array
    {
        return [
            'id' => $row->id,
            'task_name' => $row->task_name,
            'expression' => $row->expression,
            'status' => $row->status,
            'triggered_by' => $row->triggered_by,
            'started_at' => format_datetime($row->started_at),
            'finished_at' => format_datetime($row->finished_at),
            'duration_ms' => $row->duration_ms,
            'output' => $row->output,
            'error' => $row->error,
        ];
    }
}
