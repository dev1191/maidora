<?php

declare(strict_types=1);

namespace App\Queries;

use App\Domain\Payment\Models\Payment;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Spatie\QueryBuilder\AllowedFilter;

/** @extends ListQuery<Payment> */
class PaymentListQuery extends ListQuery
{
    /**
     * @return Builder<Payment>
     */
    protected function baseQuery(Request $request): Builder
    {
        return Payment::query()
            ->with(['booking:id,booking_number,status', 'customer:id,name,phone']);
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
                    $sub->where('payment_reference', 'like', "%{$search}%")
                        ->orWhereHas('booking', fn (Builder $b) => $b->where('booking_number', 'like', "%{$search}%"))
                        ->orWhereHas('customer', fn (Builder $c) => $c
                            ->where('name', 'like', "%{$search}%")
                            ->orWhere('phone', 'like', "%{$search}%"));
                });
            }),
            AllowedFilter::callback('status', function (Builder $query, mixed $value): void {
                $status = trim((string) $value);
                if ($status !== '' && $status !== 'all') {
                    $query->where('status', $status);
                }
            }),
            AllowedFilter::callback('type', function (Builder $query, mixed $value): void {
                $type = trim((string) $value);
                if ($type === '' || $type === 'all') {
                    return;
                }
                if ($type === 'bookings') {
                    $query->whereNotNull('booking_id');
                } elseif ($type === 'servicepacks') {
                    $query->whereNull('booking_id');
                }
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
     * @return array<int, string>
     */
    protected function allowedSorts(): array
    {
        return ['id', 'amount', 'paid_at', 'created_at'];
    }

    protected function defaultSort(): string
    {
        return '-id';
    }

    /**
     * @param  Payment  $model
     * @return array<string, mixed>
     */
    protected function transform(Model $model): array
    {
        $servicePackId = $model->metadata['service_pack_id'] ?? null;
        $servicePackName = null;
        if ($model->booking_id === null && is_numeric($servicePackId)) {
            $servicePackName = DB::table('service_packs')
                ->where('id', (int) $servicePackId)
                ->value('name');
        }

        return [
            'id' => $model->id,
            'payment_reference' => $model->payment_reference,
            'booking_id' => $model->booking_id,
            'booking_number' => $model->booking?->booking_number,
            'booking_status' => $model->booking?->status->value,
            'service_pack_name' => $servicePackName,
            'customer_name' => $model->customer->name ?? $model->customer->phone ?? 'Customer',
            'customer_phone' => $model->customer->phone ?? null,
            'payment_method' => $model->payment_method->value,
            'provider' => $model->provider,
            'amount' => (float) $model->amount,
            'refunded_amount' => (float) $model->refunded_amount,
            'currency' => $model->currency,
            'status' => $model->status->value,
            'paid_at' => format_datetime($model->paid_at),
            'created_at' => format_datetime($model->created_at),
        ];
    }
}
