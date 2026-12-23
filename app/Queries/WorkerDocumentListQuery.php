<?php

namespace App\Queries;

use App\Domain\Worker\Models\WorkerDocument;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;
use Spatie\QueryBuilder\AllowedFilter;

/** @extends ListQuery<WorkerDocument> */
class WorkerDocumentListQuery extends ListQuery
{
    /**
     * @return Builder<WorkerDocument>
     */
    protected function baseQuery(Request $request): Builder
    {
        $status = $this->effectiveStatus($request);

        return WorkerDocument::query()
            ->with([
                'worker:id,worker_code,display_name',
                'documentType:id,name,slug,requires_expiry',
                'reviewer:id,name',
            ])
            ->when($status !== '' && $status !== 'all', fn (Builder $query) => $query->where('status', $status));
    }

    /**
     * @return array<int, AllowedFilter|string>
     */
    protected function allowedFilters(): array
    {
        return [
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
     * The documents page sends the status as Spatie's `filter[...]` parameter,
     * defaulting to `pending` when absent (falling back to top-level keys).
     *
     * @param  list<string>  $keys
     * @return array<string, string>
     */
    public function filters(Request $request, array $keys = ['status']): array
    {
        $filter = $request->query('filter', []);
        $filter = is_array($filter) ? $filter : [];

        $filters = [];
        foreach ($keys as $key) {
            $value = $filter[$key] ?? $request->string($key);
            if ($key === 'status' && trim((string) $value) === '' && ! array_key_exists($key, $filter) && $request->query($key) === null) {
                $value = 'pending';
            }
            $filters[$key] = trim((string) $value);
        }

        return $filters;
    }

    /**
     * @return array<int, string>
     */
    protected function allowedSorts(): array
    {
        return ['id', 'expires_at', 'created_at'];
    }

    private function effectiveStatus(Request $request): string
    {
        $filter = $request->query('filter', []);
        if (is_array($filter) && array_key_exists('status', $filter)) {
            return trim((string) $filter['status']);
        }

        if ($request->query('status') !== null) {
            return trim((string) $request->string('status'));
        }

        return 'pending';
    }

    /**
     * @param  WorkerDocument  $model
     * @return array<string, mixed>
     */
    protected function transform(Model $model): array
    {
        return [
            'id' => $model->id,
            'worker_id' => $model->worker_id,
            'worker_code' => $model->worker?->worker_code,
            'worker_name' => $model->worker?->display_name,
            'document_type_name' => $model->documentType?->name,
            'original_filename' => $model->original_filename,
            'document_number' => $model->document_number,
            'expires_at' => $model->expires_at ? format_date($model->expires_at, null, $model->expires_at->format('e')) : null,
            'status' => $model->status->value,
            'rejection_reason' => $model->rejection_reason,
            'reviewed_by' => $model->reviewer?->name,
            'created_at' => format_date($model->created_at),
        ];
    }
}
