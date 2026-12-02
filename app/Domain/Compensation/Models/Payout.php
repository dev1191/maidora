<?php

namespace App\Domain\Compensation\Models;

use App\Domain\Worker\Models\WorkerProfile;
use App\Enums\PayoutMethod;
use App\Enums\PayoutStatus;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Carbon;
use Spatie\Activitylog\Models\Concerns\LogsActivity;
use Spatie\Activitylog\Support\LogOptions;

/**
 * @property int $id
 * @property string $payout_number
 * @property int $payout_period_id
 * @property int $worker_profile_id
 * @property int|null $worker_payout_account_id
 * @property PayoutMethod|null $method
 * @property string $currency
 * @property int $gross_minor
 * @property int $deduction_minor
 * @property int $net_minor
 * @property PayoutStatus $status
 * @property string|null $failure_reason
 * @property string|null $external_reference
 * @property Carbon|null $processed_at
 * @property Carbon|null $paid_at
 * @property array<string, mixed>|null $meta
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
class Payout extends Model
{
    use LogsActivity;

    protected $fillable = [
        'payout_number',
        'payout_period_id',
        'worker_profile_id',
        'worker_payout_account_id',
        'method',
        'currency',
        'gross_minor',
        'deduction_minor',
        'net_minor',
        'status',
        'failure_reason',
        'external_reference',
        'processed_at',
        'paid_at',
        'meta',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'method' => PayoutMethod::class,
            'gross_minor' => 'integer',
            'deduction_minor' => 'integer',
            'net_minor' => 'integer',
            'status' => PayoutStatus::class,
            'processed_at' => 'datetime',
            'paid_at' => 'datetime',
            'meta' => 'array',
        ];
    }

    public function getActivitylogOptions(): LogOptions
    {
        return LogOptions::defaults()
            ->logOnly(['status', 'net_minor', 'failure_reason', 'external_reference'])
            ->logOnlyDirty()
            ->dontLogEmptyChanges();
    }

    /**
     * @return BelongsTo<PayoutPeriod, $this>
     */
    public function period(): BelongsTo
    {
        return $this->belongsTo(PayoutPeriod::class, 'payout_period_id');
    }

    /**
     * @return BelongsTo<WorkerProfile, $this>
     */
    public function worker(): BelongsTo
    {
        return $this->belongsTo(WorkerProfile::class, 'worker_profile_id');
    }

    /**
     * @return BelongsTo<WorkerPayoutAccount, $this>
     */
    public function payoutAccount(): BelongsTo
    {
        return $this->belongsTo(WorkerPayoutAccount::class, 'worker_payout_account_id');
    }

    /**
     * @return HasMany<PayoutItem, $this>
     */
    public function items(): HasMany
    {
        return $this->hasMany(PayoutItem::class);
    }

    /**
     * @return HasMany<PayoutReconciliation, $this>
     */
    public function reconciliations(): HasMany
    {
        return $this->hasMany(PayoutReconciliation::class);
    }
}
