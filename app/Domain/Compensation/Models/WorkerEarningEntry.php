<?php

namespace App\Domain\Compensation\Models;

use App\Domain\Booking\Models\Booking;
use App\Domain\Worker\Models\WorkerProfile;
use App\Enums\LedgerDirection;
use App\Enums\WorkerEarningSourceType;
use App\Enums\WorkerEarningStatus;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property int $worker_profile_id
 * @property int|null $worker_earning_id
 * @property WorkerEarningSourceType $source_type
 * @property int $source_id
 * @property int|null $booking_id
 * @property int|null $worker_shift_id
 * @property int|null $compensation_plan_id
 * @property LedgerDirection $direction
 * @property int $amount_minor
 * @property string $currency
 * @property WorkerEarningStatus $status
 * @property string $idempotency_key
 * @property array<string, mixed> $policy_snapshot
 * @property int|null $reversed_entry_id
 * @property string|null $notes
 * @property Carbon $earned_at
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
class WorkerEarningEntry extends Model
{
    protected $fillable = [
        'worker_profile_id',
        'worker_earning_id',
        'source_type',
        'source_id',
        'booking_id',
        'worker_shift_id',
        'compensation_plan_id',
        'direction',
        'amount_minor',
        'currency',
        'status',
        'idempotency_key',
        'policy_snapshot',
        'reversed_entry_id',
        'notes',
        'earned_at',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'source_type' => WorkerEarningSourceType::class,
            'source_id' => 'integer',
            'direction' => LedgerDirection::class,
            'amount_minor' => 'integer',
            'status' => WorkerEarningStatus::class,
            'policy_snapshot' => 'array',
            'earned_at' => 'datetime',
        ];
    }

    /**
     * @return BelongsTo<WorkerProfile, $this>
     */
    public function worker(): BelongsTo
    {
        return $this->belongsTo(WorkerProfile::class, 'worker_profile_id');
    }

    /**
     * @return BelongsTo<WorkerEarning, $this>
     */
    public function dailyStatement(): BelongsTo
    {
        return $this->belongsTo(WorkerEarning::class, 'worker_earning_id');
    }

    /**
     * @return BelongsTo<Booking, $this>
     */
    public function booking(): BelongsTo
    {
        return $this->belongsTo(Booking::class);
    }

    /**
     * @return BelongsTo<WorkerShift, $this>
     */
    public function shift(): BelongsTo
    {
        return $this->belongsTo(WorkerShift::class, 'worker_shift_id');
    }

    /**
     * @return BelongsTo<WorkerCompensationPlan, $this>
     */
    public function compensationPlan(): BelongsTo
    {
        return $this->belongsTo(WorkerCompensationPlan::class, 'compensation_plan_id');
    }

    /**
     * @return BelongsTo<self, $this>
     */
    public function reversedEntry(): BelongsTo
    {
        return $this->belongsTo(self::class, 'reversed_entry_id');
    }

    /**
     * @return HasOne<PayoutItem, $this>
     */
    public function payoutItem(): HasOne
    {
        return $this->hasOne(PayoutItem::class, 'worker_earning_entry_id');
    }
}
