<?php

namespace App\Queries;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;
use Illuminate\Pagination\LengthAwarePaginator;
use Spatie\QueryBuilder\AllowedFilter;
use Spatie\QueryBuilder\QueryBuilder;

/**
 * @template TModel of Model
 */
abstract class ListQuery
{
    /**
     * @return Builder<TModel>
     */
    abstract protected function baseQuery(Request $request): Builder;

    /**
     * @return array<int, AllowedFilter|string>
     */
    abstract protected function allowedFilters(): array;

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
     * @return array<string, mixed>
     */
    abstract protected function transform(Model $model): array;

    /**
     * @return LengthAwarePaginator<int, array<string, mixed>>
     */
    public function paginate(Request $request, int $perPage = 15): LengthAwarePaginator
    {
        $perPage = min(max($perPage, 1), 100);

        /** @var LengthAwarePaginator<int, array<string, mixed>> $paginator */
        $paginator = QueryBuilder::for($this->baseQuery($request), $request)
            ->allowedFilters(...$this->allowedFilters())
            ->allowedSorts(...$this->allowedSorts())
            ->defaultSort($this->defaultSort())
            ->paginate($perPage)
            ->withQueryString()
            ->through(fn (Model $model): array => $this->transform($model));

        return $paginator;
    }

    /**
     * @param  list<string>  $keys
     * @return array<string, string>
     */
    public function filters(Request $request, array $keys = ['search', 'status']): array
    {
        $filters = [];

        foreach ($keys as $key) {
            $filters[$key] = trim((string) $request->string($key));
        }

        return $filters;
    }
}
