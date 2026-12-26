<?php

declare(strict_types=1);

namespace App\Queries;

use App\Domain\Content\Models\Blog;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;
use Spatie\QueryBuilder\AllowedFilter;

/** @extends ListQuery<Blog> */
class BlogListQuery extends ListQuery
{
    /**
     * @return Builder<Blog>
     */
    protected function baseQuery(Request $request): Builder
    {
        return Blog::query()->with('author:id,name,email');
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
                    $sub->where('title', 'like', "%{$search}%")
                        ->orWhere('slug', 'like', "%{$search}%")
                        ->orWhere('category', 'like', "%{$search}%");
                });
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
        return ['id', 'title', 'published_at', 'created_at'];
    }

    protected function defaultSort(): string
    {
        return '-created_at';
    }

    /**
     * @param  Blog  $model
     * @return array<string, mixed>
     */
    protected function transform(Model $model): array
    {
        return [
            'id' => $model->id,
            'title' => $model->title,
            'slug' => $model->slug,
            'excerpt' => $model->excerpt,
            'category' => $model->category,
            'status' => $model->status,
            'featured_image' => $model->featured_image,
            'author_name' => $model->author->name ?? 'Unknown',
            'published_at' => format_date($model->published_at),
            'created_at' => format_date($model->created_at),
        ];
    }
}
