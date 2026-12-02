<?php

namespace App\Domain\Compensation\Models;

use App\Domain\Zone\Models\ServiceZone;
use App\Enums\PayoutPeriodStatus;
use App\Models\User;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Carbon;
use Spatie\Activitylog\Models\Concerns\LogsActivity;
use Spatie\Activitylog\Support\LogOptions;

/**
 * @property int $id
 * @property string $code
 * @property string $name
 * @property int|null $zone_id
 * @property Carbon $period_start_date
 * @property Carbon $period_end_date
 * @property string $currency
 * @property PayoutPeriodStatus $status
 * @property int $total_workers
 * @property int $total_gross_minor
 * @property int $total_net_minor
 * @property int $exception_count
 * @property Carbon|null $calculated_at
 * @property int|null $approved_by
 * @property Carbon|null $approved_at
 * @property Carbon|null $closed_at
 * @property array<string, mixed>|null $meta
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
class PayoutPeriod extends Model
{
    use LogsActivity;

    protected $fillable = [
        'code',
        'name',
        'zone_id',
        'period_start_date',
        'period_end_date',
        'currency',
        'status',
        'total_workers',
        'total_gross_minor',
        'total_net_minor',
        'exception_count',
        'calculated_at',
        'approved_by',
        'approved_at',
        'closed_at',
        'meta',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'period_start_date' => 'date',
            'period_end_date' => 'date',
            'status' => PayoutPeriodStatus::class,
            'total_workers' => 'integer',
            'total_gross_minor' => 'integer',
            'total_net_minor' => 'integer',
            'exception_count' => 'integer',
            'calculated_at' => 'datetime',
            'approved_at' => 'datetime',
            'closed_at' => 'datetime',
            'meta' => 'array',
        ];
    }

    public function getActivitylogOptions(): LogOptions
    {
        return LogOptions::defaults()
            ->logOnly(['status', 'total_workers', 'total_net_minor', 'exception_count', 'approved_by'])
            ->logOnlyDirty()
            ->dontLogEmptyChanges();
    }

    /**
     * @return BelongsTo<ServiceZone, $this>
     */
    public function zone(): BelongsTo
    {
        return $this->belongsTo(ServiceZone::class, 'zone_id');
    }

    /**
     * @return BelongsTo<User, $this>
     */
    public function approver(): BelongsTo
    {
        return $this->belongsTo(User::class, 'approved_by');
    }

    /**
     * @return HasMany<Payout, $this>
     */
    public function payouts(): HasMany
    {
        return $this->hasMany(Payout::class);
    }
}
