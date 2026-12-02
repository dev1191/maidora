<?php

namespace App\Domain\Compensation\Models;

use App\Domain\Worker\Models\WorkerProfile;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property int $worker_profile_id
 * @property Carbon $earning_date
 * @property string $currency
 * @property int $gross_minor
 * @property int $reversal_minor
 * @property int $net_minor
 * @property int $available_minor
 * @property int $reserved_minor
 * @property int $paid_minor
 * @property int $entries_count
 * @property Carbon|null $rebuilt_at
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
class WorkerEarning extends Model
{
    protected $fillable = [
        'worker_profile_id',
        'earning_date',
        'currency',
        'gross_minor',
        'reversal_minor',
        'net_minor',
        'available_minor',
        'reserved_minor',
        'paid_minor',
        'entries_count',
        'rebuilt_at',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'earning_date' => 'date',
            'gross_minor' => 'integer',
            'reversal_minor' => 'integer',
            'net_minor' => 'integer',
            'available_minor' => 'integer',
            'reserved_minor' => 'integer',
            'paid_minor' => 'integer',
            'entries_count' => 'integer',
            'rebuilt_at' => 'datetime',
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
     * @return HasMany<WorkerEarningEntry, $this>
     */
    public function entries(): HasMany
    {
        return $this->hasMany(WorkerEarningEntry::class, 'worker_earning_id');
    }
}
