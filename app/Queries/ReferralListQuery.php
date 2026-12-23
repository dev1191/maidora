<?php

namespace App\Queries;

use App\Domain\Customer\Models\Referral;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;
use Spatie\QueryBuilder\AllowedFilter;

/** @extends ListQuery<Referral> */
class ReferralListQuery extends ListQuery
{
    /**
     * @return Builder<Referral>
     */
    protected function baseQuery(Request $request): Builder
    {
        return Referral::query()
            ->with([
                'referrer:id,name,email',
                'referred:id,name,email',
                'referralCode:id,code',
                'qualifyingBooking:id,booking_number',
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
                    $sub->whereHas('referralCode', fn (Builder $c) => $c->where('code', 'like', "%{$search}%"))
                        ->orWhereHas('referrer', fn (Builder $u) => $u->where('name', 'like', "%{$search}%")
                            ->orWhere('email', 'like', "%{$search}%"))
                        ->orWhereHas('referred', fn (Builder $u) => $u->where('name', 'like', "%{$search}%")
                            ->orWhere('email', 'like', "%{$search}%"))
                        ->orWhereHas('qualifyingBooking', fn (Builder $b) => $b->where('booking_number', 'like', "%{$search}%"));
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
     * The referrals page sends filters as Spatie's `filter[...]` parameters,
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
        return ['id', 'qualified_at', 'rewarded_at', 'created_at'];
    }

    /**
     * @param  Referral  $model
     * @return array<string, mixed>
     */
    protected function transform(Model $model): array
    {
        return [
            'id' => $model->id,
            'code' => $model->referralCode->code ?? '',
            'referrer_name' => $model->referrer->name ?? 'Unknown',
            'referrer_email' => demo_mask_email($model->referrer?->email),
            'referred_name' => $model->referred->name ?? 'Unknown',
            'referred_email' => demo_mask_email($model->referred?->email),
            'booking_number' => $model->qualifyingBooking?->booking_number,
            'status' => $model->status->value,
            'referrer_reward_amount' => (float) $model->referrer_reward_amount,
            'referred_reward_amount' => (float) $model->referred_reward_amount,
            'qualified_at' => format_datetime($model->qualified_at),
            'rewarded_at' => format_datetime($model->rewarded_at),
        ];
    }
}
