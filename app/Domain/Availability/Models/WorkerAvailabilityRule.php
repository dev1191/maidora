<?php

namespace App\Domain\Availability\Models;

use App\Domain\Worker\Models\WorkerProfile;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property int $worker_id
 * @property int $weekday
 * @property string $start_time
 * @property string $end_time
 * @property string $timezone
 * @property bool $active
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
class WorkerAvailabilityRule extends Model
{
    protected $fillable = [
        'worker_id',
        'weekday',
        'start_time',
        'end_time',
        'timezone',
        'active',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'weekday' => 'integer',
            'active' => 'boolean',
        ];
    }

    /**
     * @return BelongsTo<WorkerProfile, $this>
     */
    public function worker(): BelongsTo
    {
        return $this->belongsTo(WorkerProfile::class, 'worker_id');
    }
}
