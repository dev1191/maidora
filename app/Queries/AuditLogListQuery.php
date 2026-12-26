<?php

declare(strict_types=1);

namespace App\Queries;

use App\Models\User;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;
use Spatie\Activitylog\Models\Activity;
use Spatie\QueryBuilder\AllowedFilter;

/** @extends ListQuery<Activity> */
class AuditLogListQuery extends ListQuery
{
    /**
     * @return Builder<Activity>
     */
    protected function baseQuery(Request $request): Builder
    {
        return Activity::query()->with('causer');
    }

    /**
     * @return array<int, AllowedFilter|string>
     */
    protected function allowedFilters(): array
    {
        return [
            AllowedFilter::callback('log_name', function (Builder $query, mixed $value): void {
                $logName = trim((string) $value);
                if ($logName !== '' && $logName !== 'all') {
                    $query->where('log_name', $logName);
                }
            }),
            AllowedFilter::callback('search', function (Builder $query, mixed $value): void {
                $search = trim((string) $value);
                if ($search !== '') {
                    $query->where('description', 'like', "%{$search}%");
                }
            }),
        ];
    }

    /**
     * @return array<int, string>
     */
    protected function allowedSorts(): array
    {
        return ['id', 'created_at'];
    }

    protected function defaultSort(): string
    {
        return '-id';
    }

    /**
     * @param  Activity  $model
     * @return array<string, mixed>
     */
    protected function transform(Model $model): array
    {
        $causer = $model->causer;

        return [
            'id' => $model->id,
            'log_name' => $model->log_name,
            'event' => $model->event,
            'description' => $model->description,
            'causer_name' => $causer instanceof User ? ($causer->name ?? $causer->email) : 'System',
            'subject_type' => $model->subject_type ? class_basename($model->subject_type) : null,
            'subject_id' => $model->subject_id,
            'properties' => $model->properties->toArray(),
            'attribute_changes' => $model->attribute_changes->toArray(),
            'created_at' => format_datetime($model->created_at),
        ];
    }
}
