<?php

namespace App\Domain\Compensation\Models;

use App\Domain\Worker\Models\WorkerProfile;
use App\Domain\Zone\Models\ServiceZone;
use App\Enums\ShiftStatus;
use App\Models\User;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Carbon;
use Spatie\Activitylog\Models\Concerns\LogsActivity;
use Spatie\Activitylog\Support\LogOptions;

/**
 * @property int $id
 * @property int $worker_profile_id
 * @property int|null $zone_id
 * @property int|null $compensation_plan_id
 * @property Carbon $shift_date
 * @property Carbon $scheduled_start_at
 * @property Carbon $scheduled_end_at
 * @property Carbon|null $check_in_at
 * @property Carbon|null $checked_in_at
 * @property Carbon|null $check_out_at
 * @property string|null $check_in_latitude
 * @property string|null $check_in_longitude
 * @property string|null $check_out_latitude
 * @property string|null $check_out_longitude
 * @property int $eligible_minutes
 * @property ShiftStatus $status
 * @property int|null $approved_by
 * @property Carbon|null $approved_at
 * @property string|null $rejection_reason
 * @property array<string, mixed>|null $meta
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
class WorkerShift extends Model
{
    use LogsActivity;

    protected $fillable = [
        'worker_profile_id',
        'zone_id',
        'compensation_plan_id',
        'shift_date',
        'scheduled_start_at',
        'scheduled_end_at',
        'check_in_at',
        'check_out_at',
        'check_in_latitude',
        'check_in_longitude',
        'check_out_latitude',
        'check_out_longitude',
        'eligible_minutes',
        'status',
        'approved_by',
        'approved_at',
        'rejection_reason',
        'meta',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'shift_date' => 'date',
            'scheduled_start_at' => 'datetime',
            'scheduled_end_at' => 'datetime',
            'check_in_at' => 'datetime',
            'check_out_at' => 'datetime',
            'check_in_latitude' => 'decimal:7',
            'check_in_longitude' => 'decimal:7',
            'check_out_latitude' => 'decimal:7',
            'check_out_longitude' => 'decimal:7',
            'eligible_minutes' => 'integer',
            'status' => ShiftStatus::class,
            'approved_at' => 'datetime',
            'meta' => 'array',
        ];
    }

    public function getActivitylogOptions(): LogOptions
    {
        return LogOptions::defaults()
            ->logOnly(['status', 'eligible_minutes', 'approved_by', 'rejection_reason'])
            ->logOnlyDirty()
            ->dontLogEmptyChanges();
    }

    /**
     * @return BelongsTo<WorkerProfile, $this>
     */
    public function worker(): BelongsTo
    {
        return $this->belongsTo(WorkerProfile::class, 'worker_profile_id');
    }

    /**
     * @return BelongsTo<ServiceZone, $this>
     */
    public function zone(): BelongsTo
    {
        return $this->belongsTo(ServiceZone::class, 'zone_id');
    }

    /**
     * @return BelongsTo<WorkerCompensationPlan, $this>
     */
    public function compensationPlan(): BelongsTo
    {
        return $this->belongsTo(WorkerCompensationPlan::class, 'compensation_plan_id');
    }

    /**
     * @return BelongsTo<User, $this>
     */
    public function approver(): BelongsTo
    {
        return $this->belongsTo(User::class, 'approved_by');
    }

    /**
     * @return HasMany<WorkerEarningEntry, $this>
     */
    public function earningEntries(): HasMany
    {
        return $this->hasMany(WorkerEarningEntry::class, 'worker_shift_id');
    }
}
